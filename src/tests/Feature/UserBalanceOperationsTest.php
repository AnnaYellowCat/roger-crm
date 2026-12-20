<?php

namespace Tests\Feature;

use App\Models\Transaction;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UserBalanceOperationsTest extends TestCase
{
    use RefreshDatabase;

    public function test_deposit_increases_balance_and_creates_topup_transaction(): void
    {
        $user = User::factory()->create(['balance' => 0]);

        $user->deposit(500, 'Пополнение');

        $user->refresh();
        $this->assertEquals(500.0, (float) $user->balance);
        $this->assertNotNull($user->last_topup_at);
        $this->assertDatabaseHas('transactions', [
            'user_id' => $user->id,
            'type' => Transaction::TYPE_TOPUP,
            'amount' => 500,
        ]);
    }

    public function test_withdraw_decreases_balance_and_creates_withdrawal_transaction(): void
    {
        $user = User::factory()->create(['balance' => 300]);

        $user->withdraw(100, 'Списание');

        $this->assertEquals(200.0, (float) $user->refresh()->balance);
        $this->assertDatabaseHas('transactions', [
            'user_id' => $user->id,
            'type' => Transaction::TYPE_WITHDRAWAL,
            'amount' => -100,
        ]);
    }

    public function test_withdraw_fails_when_insufficient_balance(): void
    {
        $user = User::factory()->create(['balance' => 50]);

        $this->expectException(\Exception::class);
        $user->withdraw(100, 'Списание');

        $this->assertEquals(50.0, (float) $user->refresh()->balance);
        $this->assertDatabaseCount('transactions', 0);
    }

    public function test_add_refund_creates_refund_transaction(): void
    {
        $user = User::factory()->create(['balance' => 100]);

        $user->addRefund(200, 'Возврат');

        $this->assertEquals(300.0, (float) $user->refresh()->balance);
        $this->assertDatabaseHas('transactions', [
            'user_id' => $user->id,
            'type' => Transaction::TYPE_REFUND,
            'amount' => 200,
        ]);
    }

    public function test_add_compensation_creates_compensation_transaction(): void
    {
        $user = User::factory()->create(['balance' => 0]);

        $user->addCompensation(150, 'Компенсация');

        $this->assertEquals(150.0, (float) $user->refresh()->balance);
        $this->assertDatabaseHas('transactions', [
            'user_id' => $user->id,
            'type' => Transaction::TYPE_COMPENSATION,
            'amount' => 150,
        ]);
    }

    public function test_transaction_stats(): void
    {
        $user = User::factory()->create(['balance' => 0]);
        $user->deposit(500, 'Пополнение');
        $user->makePayment(200, 'Оплата');

        $stats = $user->getTransactionStats();

        $this->assertEquals(500.0, (float) $stats['total_income']);
        $this->assertEquals(200.0, (float) $stats['total_expenses']);
        $this->assertEquals(2, $stats['transaction_count']);
    }

    public function test_payment_history_returns_recent_transactions(): void
    {
        $user = User::factory()->create(['balance' => 0]);
        $user->deposit(100, 'Первое');
        $user->makePayment(30, 'Второе');

        $history = $user->getPaymentHistory(10);

        $this->assertCount(2, $history);
    }
}
