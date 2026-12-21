<?php

namespace Tests\Feature;

use App\Models\Transaction;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class TransactionsPageTest extends TestCase
{
    use RefreshDatabase;

    public function test_transactions_page_renders_with_stats_and_only_own_transactions(): void
    {
        $user = User::factory()->create(['balance' => 1000]);
        $other = User::factory()->create(['balance' => 500]);

        $user->deposit(500, 'Пополнение');
        $user->makePayment(200, 'Оплата');
        $other->deposit(300, 'Чужое пополнение');

        $response = $this->actingAs($user)->get('/transactions');

        $response->assertOk();
        $response->assertInertia(fn (Assert $page) => $page
            ->component('TransactionsPage')
            ->has('transactions.data', 2)
            ->where('stats.total_count', 2)
            ->where('stats.positive_amount', 500)
            ->where('stats.negative_amount', -200)
        );
    }

    public function test_transactions_can_be_filtered_by_type(): void
    {
        $user = User::factory()->create(['balance' => 0]);
        $user->deposit(100, 'Пополнение');
        $user->makePayment(50, 'Оплата');

        $response = $this->actingAs($user)->get('/transactions?type=payment');

        $response->assertOk();
        $response->assertInertia(fn (Assert $page) => $page
            ->has('transactions.data', 1)
            ->where('transactions.data.0.type', Transaction::TYPE_PAYMENT)
            ->where('filters.type', Transaction::TYPE_PAYMENT)
        );
    }

    public function test_transactions_support_sorting(): void
    {
        $user = User::factory()->create(['balance' => 0]);
        $user->deposit(100, 'Первое');
        $user->makePayment(50, 'Второе');

        $response = $this->actingAs($user)->get('/transactions?sort=amount&direction=asc');

        $response->assertOk();
        $response->assertInertia(fn (Assert $page) => $page
            ->where('transactions.data.0.amount', '-50.00')
            ->where('transactions.data.1.amount', '100.00')
            ->where('filters.sort', 'amount')
            ->where('filters.direction', 'asc')
        );
    }

    public function test_transactions_page_requires_auth(): void
    {
        $this->get('/transactions')->assertRedirect('/login');
    }
}
