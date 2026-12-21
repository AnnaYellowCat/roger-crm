<?php

namespace Tests\Unit;

use App\Models\Transaction;
use PHPUnit\Framework\TestCase;

class TransactionModelTest extends TestCase
{
    public function test_is_positive(): void
    {
        $this->assertTrue((new Transaction(['amount' => 100]))->isPositive());
        $this->assertFalse((new Transaction(['amount' => -100]))->isPositive());
        $this->assertFalse((new Transaction(['amount' => 0]))->isPositive());
    }

    public function test_get_formatted_amount(): void
    {
        $this->assertEquals('+100.00 ₽', (new Transaction(['amount' => 100]))->getFormattedAmount());
        $this->assertEquals('-100.00 ₽', (new Transaction(['amount' => -100]))->getFormattedAmount());
    }

    public function test_get_type_label(): void
    {
        $this->assertEquals('Пополнение', (new Transaction(['type' => 'topup']))->getTypeLabel());
        $this->assertEquals('Оплата брони', (new Transaction(['type' => 'payment']))->getTypeLabel());
        $this->assertEquals('Возврат средств', (new Transaction(['type' => 'refund']))->getTypeLabel());
        $this->assertEquals('Компенсация', (new Transaction(['type' => 'compensation']))->getTypeLabel());
        $this->assertEquals('Списание', (new Transaction(['type' => 'withdrawal']))->getTypeLabel());
        $this->assertEquals('unknown', (new Transaction(['type' => 'unknown']))->getTypeLabel());
    }
}
