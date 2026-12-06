<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Transaction extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'booking_id',
        'amount',
        'type',
        'status',
        'description',
        'metadata',
    ];

    protected $casts = [
        'amount' => 'decimal:2',
        'metadata' => 'array',
    ];

    const TYPE_TOPUP = 'topup';

    const TYPE_PAYMENT = 'payment';

    const TYPE_REFUND = 'refund';

    const TYPE_COMPENSATION = 'compensation';

    const TYPE_WITHDRAWAL = 'withdrawal';

    const STATUS_PENDING = 'pending';

    const STATUS_COMPLETED = 'completed';

    const STATUS_FAILED = 'failed';

    const STATUS_CANCELLED = 'cancelled';

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function booking()
    {
        return $this->belongsTo(Booking::class);
    }

    public function isPositive()
    {
        return $this->amount > 0;
    }

    public function getFormattedAmount()
    {
        $sign = $this->isPositive() ? '+' : '';

        return $sign.number_format($this->amount, 2).' ₽';
    }

    public function getTypeLabel()
    {
        $labels = [
            self::TYPE_TOPUP => 'Пополнение',
            self::TYPE_PAYMENT => 'Оплата брони',
            self::TYPE_REFUND => 'Возврат средств',
            self::TYPE_COMPENSATION => 'Компенсация',
            self::TYPE_WITHDRAWAL => 'Списание',
        ];

        return $labels[$this->type] ?? $this->type;
    }
}
