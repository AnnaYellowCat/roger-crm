<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Support\Facades\DB;

class User extends Authenticatable
{
    use HasFactory, Notifiable;

    protected $fillable = [
        'name',
        'email',
        'password',
        'balance',
        'last_topup_at',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'balance' => 'decimal:2',
            'last_topup_at' => 'datetime',
        ];
    }

    public function transactions()
    {
        return $this->hasMany(Transaction::class);
    }

    public function hasSufficientBalance($amount)
    {
        return $this->balance >= $amount;
    }

    public function changeBalance($amount, $description = null, $type = Transaction::TYPE_TOPUP, $metadata = [])
    {
        DB::transaction(function () use ($amount, $description, $type, $metadata) {
            $balanceBefore = $this->balance;

            if ($amount < 0 && ! $this->hasSufficientBalance(abs($amount))) {
                throw new \Exception('Недостаточно средств на балансе');
            }

            $this->balance += $amount;

            if ($amount > 0) {
                $this->last_topup_at = now();
            }

            $this->save();

            Transaction::create([
                'user_id' => $this->id,
                'amount' => $amount,
                'type' => $type,
                'status' => Transaction::STATUS_COMPLETED,
                'description' => $description ?: "Транзакция ({$type})",
                'metadata' => array_merge([
                    'balance_before' => (float) $balanceBefore,
                    'balance_after' => (float) $this->balance,
                    'operation_timestamp' => now()->toISOString(),
                ], $metadata),
            ]);
        });

        return $this;
    }

    public function deposit($amount, $description = null, $metadata = [])
    {
        return $this->changeBalance(
            abs($amount),
            $description,
            Transaction::TYPE_TOPUP,
            $metadata
        );
    }

    public function withdraw($amount, $description = null, $metadata = [])
    {
        return $this->changeBalance(
            -abs($amount),
            $description,
            Transaction::TYPE_WITHDRAWAL,
            $metadata
        );
    }

    public function getPaymentHistory($limit = 50)
    {
        return $this->transactions()
            ->latest()
            ->limit($limit)
            ->get();
    }

    public function getFormattedBalance()
    {
        return number_format($this->balance, 2).' ₽';
    }
}
