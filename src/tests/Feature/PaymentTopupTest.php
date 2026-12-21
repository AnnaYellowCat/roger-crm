<?php

namespace Tests\Feature;

use App\Models\Transaction;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PaymentTopupTest extends TestCase
{
    use RefreshDatabase;

    public function test_topup_increases_balance_and_creates_transaction(): void
    {
        $user = User::factory()->create(['balance' => 100]);

        $response = $this->actingAs($user)->post('/balance/topup', [
            'amount' => 500,
            'description' => 'Пополнение через профиль',
        ]);

        $response->assertRedirect();
        $response->assertSessionHas('success');

        $user->refresh();
        $this->assertEquals(600.0, (float) $user->balance);
        $this->assertNotNull($user->last_topup_at);

        $this->assertDatabaseHas('transactions', [
            'user_id' => $user->id,
            'type' => Transaction::TYPE_TOPUP,
            'amount' => 500,
            'description' => 'Пополнение через профиль',
        ]);
    }

    public function test_topup_uses_default_description_when_empty(): void
    {
        $user = User::factory()->create(['balance' => 0]);

        $this->actingAs($user)->post('/balance/topup', [
            'amount' => 100,
        ])->assertRedirect();

        $this->assertDatabaseHas('transactions', [
            'user_id' => $user->id,
            'description' => 'Пополнение баланса',
        ]);
    }

    public function test_topup_validates_amount_boundaries(): void
    {
        $user = User::factory()->create(['balance' => 0]);

        $this->actingAs($user)->post('/balance/topup', ['amount' => 99])
            ->assertSessionHasErrors('amount');

        $this->actingAs($user)->post('/balance/topup', ['amount' => 50001])
            ->assertSessionHasErrors('amount');

        $this->actingAs($user)->post('/balance/topup', [])
            ->assertSessionHasErrors('amount');

        $this->assertEquals(0.0, (float) $user->refresh()->balance);
        $this->assertDatabaseCount('transactions', 0);
    }

    public function test_topup_requires_auth(): void
    {
        $this->post('/balance/topup', ['amount' => 500])
            ->assertRedirect('/login');
    }
}
