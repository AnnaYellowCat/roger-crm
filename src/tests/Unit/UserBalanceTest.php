<?php

namespace Tests\Unit;

use App\Models\User;
use PHPUnit\Framework\TestCase;

class UserBalanceTest extends TestCase
{
    public function test_has_sufficient_balance(): void
    {
        $user = new User(['balance' => 100]);

        $this->assertTrue($user->hasSufficientBalance(100));
        $this->assertTrue($user->hasSufficientBalance(50));
        $this->assertFalse($user->hasSufficientBalance(101));
    }

    public function test_formatted_balance(): void
    {
        $user = new User(['balance' => 1234.5]);

        $this->assertEquals('1,234.50 ₽', $user->getFormattedBalance());
    }
}
