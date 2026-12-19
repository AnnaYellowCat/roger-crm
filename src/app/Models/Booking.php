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

    public function seats()
    {
        return $this->belongsToMany(Seat::class, 'booking_seat')->withTimestamps();
    }

    public function transactions()
    {
        return $this->hasMany(Transaction::class);
    }

    public function getGroup()
    {
        $group = self::where('user_id', $this->user_id)
            ->where('building_id', $this->building_id)
            ->where('booking_date', $this->booking_date)
            ->where('booking_end_date', $this->booking_end_date)
            ->where('created_at', $this->created_at)
            ->get();

        return $group->isEmpty() ? collect([$this]) : $group;
    }

    public function canBeCancelled()
    {
        if ($this->status !== self::STATUS_ACTIVE) {
            return false;
        }

        $deadline = $this->refund_deadline ?? Carbon::parse($this->booking_date)->subHours(24);

        return now()->lte($deadline);
    }

    public function cancel($reason = null)
    {
        DB::transaction(function () use ($reason) {
            if (! $this->canBeCancelled()) {
                throw new \Exception('Отменить бронь можно не позднее чем за 24 часа до её начала');
            }

            $group = self::where('user_id', $this->user_id)
                ->where('building_id', $this->building_id)
                ->where('booking_date', $this->booking_date)
                ->where('booking_end_date', $this->booking_end_date)
                ->where('created_at', $this->created_at)
                ->where('status', self::STATUS_ACTIVE)
                ->get();

            if ($group->isEmpty()) {
                $group = collect([$this]);
            }

            $wasPaid = $this->payment_status === self::PAYMENT_PAID;
            $wasRefundable = $wasPaid && $this->is_refundable;

            foreach ($group as $item) {
                $item->update([
                    'status' => self::STATUS_CANCELLED,
                    'cancellation_reason' => $reason,
                    'cancelled_at' => now(),
                ]);
            }

            if ($wasPaid && $wasRefundable) {
                $totalPaid = $group->sum('amount_paid');

                if ($totalPaid > 0) {
                    $first = $group->first();

                    $this->user->addRefund(
                        $totalPaid,
                        "Возврат за отмену брони #{$first->id}: {$reason}",
                        [
                            'booking_id' => $first->id,
                            'booking_ids' => $group->pluck('id')->all(),
                            'booking_date' => $this->booking_date->format('Y-m-d'),
                            'building_name' => $this->building->name ?? 'Неизвестно',
                            'seat_name' => $this->seat->name ?? 'Неизвестно',
                            'refund_reason' => $reason,
                            'original_amount' => $totalPaid,
                            'refund_percentage' => 100,
                        ]
                    );

                    foreach ($group as $item) {
                        $item->update([
                            'payment_status' => self::PAYMENT_REFUNDED,
                            'refund_amount' => $item->amount_paid,
                            'refunded_at' => now(),
                            'is_refundable' => false,
                        ]);
                    }
                }
            }
        });

        $this->refresh();

        return $this;
    }

    public function pay($description = null)
    {
        DB::transaction(function () use ($description) {
            $group = self::where('user_id', $this->user_id)
                ->where('building_id', $this->building_id)
                ->where('booking_date', $this->booking_date)
                ->where('booking_end_date', $this->booking_end_date)
                ->where('created_at', $this->created_at)
                ->where('status', self::STATUS_ACTIVE)
                ->where('payment_status', self::PAYMENT_PENDING)
                ->get();

            if ($group->isEmpty()) {
                if ($this->payment_status === self::PAYMENT_PAID) {
                    throw new \Exception('Бронь уже оплачена');
                }
                $group = collect([$this]);
            }

            $total = $group->sum('total_price');

            if (! $this->user->hasSufficientBalance($total)) {
                throw new \Exception('Недостаточно средств на балансе для оплаты брони');
            }

            $first = $group->first();

            $this->user->makePayment(
                $total,
                $description ?: 'Оплата брони #'.$first->id,
                [
                    'booking_id' => $first->id,
                    'booking_ids' => $group->pluck('id')->all(),
                    'booking_date' => $this->booking_date->format('Y-m-d'),
                    'building_name' => $this->building->name ?? 'Неизвестно',
                    'seat_name' => $this->seat->name ?? 'Неизвестно',
                    'original_price' => $group->sum('original_price'),
                    'discount_amount' => $group->sum('discount_amount'),
                    'total_price' => $total,
                ]
            );

            foreach ($group as $item) {
                $item->update([
                    'payment_status' => self::PAYMENT_PAID,
                    'amount_paid' => $item->total_price,
                    'paid_at' => now(),
                    'is_refundable' => true,
                    'refund_deadline' => Carbon::parse($item->booking_date)->subHours(24),
                ]);
            }
        });

        $this->refresh();

        return $this;
    }

    public function isRefundable()
    {
        return $this->is_refundable
            && $this->payment_status === self::PAYMENT_PAID
            && $this->canBeCancelled();
    }

    public function calculateRefundAmount()
    {
        if (! $this->isRefundable()) {
            return 0;
        }

        return $this->amount_paid;
    }
}
