<?php

namespace App\Models;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;

class Booking extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'building_id',
        'seat_id',
        'offer_id',
        'booking_date',
        'booking_end_date',
        'total_price',
        'original_price',
        'discount_amount',
        'status',
        'cancellation_reason',
        'cancelled_at',
        'payment_status',
        'amount_paid',
        'paid_at',
        'refunded_at',
        'refund_amount',
        'is_refundable',
        'refund_deadline',
    ];

    protected $casts = [
        'booking_date' => 'datetime',
        'booking_end_date' => 'datetime',
        'total_price' => 'decimal:2',
        'original_price' => 'decimal:2',
        'discount_amount' => 'decimal:2',
        'cancelled_at' => 'datetime',
        'paid_at' => 'datetime',
        'refunded_at' => 'datetime',
        'refund_deadline' => 'datetime',
        'amount_paid' => 'decimal:2',
        'refund_amount' => 'decimal:2',
        'is_refundable' => 'boolean',
    ];

    const STATUS_ACTIVE = 'active';

    const STATUS_CANCELLED = 'cancelled';

    const PAYMENT_PENDING = 'pending';

    const PAYMENT_PAID = 'paid';

    const PAYMENT_REFUNDED = 'refunded';

    const PAYMENT_PARTIALLY_REFUNDED = 'partially_refunded';

    protected static function booted()
    {
        static::creating(function ($booking) {
            $booking->refund_deadline = Carbon::parse($booking->booking_date)->subHours(24);
            $booking->is_refundable = true;
        });
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function building()
    {
        return $this->belongsTo(Building::class);
    }

    public function seat()
    {
        return $this->belongsTo(Seat::class);
    }

    public function offer()
    {
        return $this->belongsTo(Offer::class);
    }

    public function transactions()
    {
        return $this->hasMany(Transaction::class);
    }

    public function pay($description = null)
    {
        DB::transaction(function () use ($description) {
            if (! $this->user->hasSufficientBalance($this->total_price)) {
                throw new \Exception('Недостаточно средств на балансе для оплаты брони');
            }

            $this->user->makePayment(
                $this->total_price,
                $description ?: 'Оплата брони #'.$this->id,
                [
                    'booking_id' => $this->id,
                    'booking_date' => $this->booking_date->format('Y-m-d'),
                    'building_name' => $this->building->name ?? 'Неизвестно',
                    'seat_name' => $this->seat->name ?? 'Неизвестно',
                    'original_price' => $this->original_price,
                    'discount_amount' => $this->discount_amount,
                    'offer_id' => $this->offer_id,
                    'total_price' => $this->total_price,
                ]
            );

            $this->update([
                'payment_status' => self::PAYMENT_PAID,
                'amount_paid' => $this->total_price,
                'paid_at' => now(),
                'is_refundable' => true,
                'refund_deadline' => Carbon::parse($this->booking_date)->subHours(24),
            ]);
        });

        return $this;
    }
}
