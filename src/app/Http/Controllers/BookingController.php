<?php

namespace App\Http\Controllers;

use App\Enums\BookingCancellationReasons;
use App\Models\Booking;
use App\Models\Seat;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;

class BookingController extends Controller
{
    public function index()
    {
        $user = Auth::user();

        $raw = $user->bookings()
            ->with(['building', 'seat', 'user', 'transactions'])
            ->latest()
            ->get();

        $grouped = $raw->groupBy(function ($b) {
            return implode('|', [
                $b->user_id,
                $b->building_id,
                $b->booking_date?->format('Y-m-d H:i:s'),
                $b->booking_end_date?->format('Y-m-d H:i:s'),
                $b->created_at?->format('Y-m-d H:i:s'),
            ]);
        })->map(function ($group) {
            $first = $group->first();

            return [
                'id' => $first->id,
                'user_id' => $first->user_id,
                'building_id' => $first->building_id,
                'seat_ids' => $group->pluck('seat_id')->values(),
                'offer_id' => $first->offer_id,
                'booking_date' => $first->booking_date,
                'booking_end_date' => $first->booking_end_date,
                'include_overnight' => false,
                'total_day_hours' => 0,
                'total_overnights' => 0,
                'total_price' => $group->sum('total_price'),
                'original_price' => $group->sum('original_price'),
                'discount_amount' => $group->sum('discount_amount'),
                'status' => $first->status,
                'cancellation_reason' => $first->cancellation_reason,
                'cancelled_at' => $first->cancelled_at,
                'payment_status' => $first->payment_status,
                'amount_paid' => $group->sum('amount_paid'),
                'paid_at' => $first->paid_at,
                'refund_amount' => $group->sum('refund_amount'),
                'refunded_at' => $first->refunded_at,
                'is_refundable' => $first->is_refundable,
                'refund_deadline' => $first->refund_deadline,
                'can_cancel' => $first->canBeCancelled(),
                'seat_count' => $group->count(),
                'created_at' => $first->created_at,
                'updated_at' => $group->max('updated_at'),
                'building' => $first->building,
                'seats' => $group->pluck('seat')->filter()->values(),
                'user' => $first->user,
                'transactions' => $group->flatMap->transactions->unique('id')->values(),
            ];
        })->sortByDesc('created_at')->values();

        return Inertia::render('BookingsPage', [
            'bookings' => $grouped,
            'balance' => $user->getFormattedBalance(),
            'stats' => [
                'total_bookings' => $grouped->count(),
                'active_bookings' => $grouped->where('status', 'active')->count(),
                'total_spent' => $user->getTransactionStats()['total_expenses'] ?? 0,
            ],
        ]);
    }

    public function store(Request $request)
    {
        try {
            $validated = $request->validate([
                'seat_ids' => 'required|array|min:1',
                'seat_ids.*' => 'exists:seats,id',
                'booking_date' => 'required|date|after_or_equal:today',
                'booking_end_date' => 'required|date|after:booking_date',
                'include_overnight' => 'boolean',
                'total_overnights' => 'integer|min:0',
                'auto_pay' => 'boolean',
            ]);

            $user = Auth::user();
            if (! $user) {
                return back()->withErrors(['error' => 'Пользователь не аутентифицирован']);
            }

            $bookings = [];
            $totalAmount = 0;

            DB::transaction(function () use ($validated, $user, &$bookings, &$totalAmount) {
                $batchTime = now();

                foreach ($validated['seat_ids'] as $seatId) {
                    $seat = Seat::with('building')->where('id', $seatId)->lockForUpdate()->first();
                    if (! $seat) {
                        throw new \Exception('Место не найдено');
                    }

                    $existingBooking = Booking::where('seat_id', $seatId)
                        ->where('status', 'active')
                        ->where(function ($query) use ($validated) {
                            $query->whereBetween('booking_date', [$validated['booking_date'], $validated['booking_end_date']])
                                ->orWhereBetween('booking_end_date', [$validated['booking_date'], $validated['booking_end_date']])
                                ->orWhere(function ($q) use ($validated) {
                                    $q->where('booking_date', '<=', $validated['booking_date'])
                                        ->where('booking_end_date', '>=', $validated['booking_end_date']);
                                });
                        })
                        ->lockForUpdate()
                        ->first();

                    if ($existingBooking) {
                        throw new \Exception('Некоторые места уже заняты на выбранное время');
                    }

                    $start = Carbon::parse($validated['booking_date']);
                    $end = Carbon::parse($validated['booking_end_date']);

                    $dayHours = 0;
                    $overnightCount = 0;
                    $pricePerHour = $seat->price;
                    $pricePerNight = $seat->building->price_per_night ?? 0;

                    $currentMidnight = (clone $start)->setTime(0, 0, 0)->addDay();
                    $endMidnight = (clone $end)->setTime(0, 0, 0);

                    while ($currentMidnight <= $endMidnight) {
                        if ($currentMidnight > $start && $currentMidnight < $end) {
                            $overnightCount++;
                        }
                        $currentMidnight->addDay();
                    }

                    $currentHour = clone $start;
                    while ($currentHour < $end) {
                        $hour = (int) $currentHour->format('H');
                        if ($hour >= 8 && $hour < 23) {
                            $dayHours++;
                        }
                        $currentHour->addHour();
                    }

                    $dayCost = $dayHours * $pricePerHour;
                    $overnightCost = $overnightCount * $pricePerNight;
                    $finalPrice = $dayCost + $overnightCost;

                    $booking = Booking::create([
                        'user_id' => $user->id,
                        'building_id' => $seat->building_id,
                        'seat_id' => $seatId,
                        'booking_date' => $validated['booking_date'],
                        'booking_end_date' => $validated['booking_end_date'],
                        'original_price' => $finalPrice,
                        'discount_amount' => 0,
                        'total_price' => $finalPrice,
                        'status' => Booking::STATUS_ACTIVE,
                        'payment_status' => Booking::PAYMENT_PENDING,
                    ]);

                    $bookings[] = $booking;
                    $totalAmount += $finalPrice;
                }

                if (count($bookings) > 0) {
                    $ids = array_map(fn ($b) => $b->id, $bookings);
                    Booking::whereIn('id', $ids)->update([
                        'created_at' => $batchTime,
                        'updated_at' => $batchTime,
                    ]);
                    foreach ($bookings as $b) {
                        $b->created_at = $batchTime;
                        $b->updated_at = $batchTime;
                    }
                }

                if (! empty($validated['auto_pay']) && count($bookings) > 0) {
                    if (! $user->hasSufficientBalance($totalAmount)) {
                        throw new \Exception('Недостаточно средств на балансе для автоматической оплаты');
                    }

                    $first = $bookings[0];

                    $user->makePayment(
                        $totalAmount,
                        'Автоматическая оплата при бронировании',
                        [
                            'booking_id' => $first->id,
                            'booking_ids' => array_map(fn ($b) => $b->id, $bookings),
                            'booking_date' => $first->booking_date->format('Y-m-d'),
                            'building_name' => $first->building->name ?? 'Неизвестно',
                            'total_price' => $totalAmount,
                        ]
                    );

                    foreach ($bookings as $booking) {
                        $booking->update([
                            'payment_status' => Booking::PAYMENT_PAID,
                            'amount_paid' => $booking->total_price,
                            'paid_at' => now(),
                            'is_refundable' => true,
                            'refund_deadline' => Carbon::parse($booking->booking_date)->subHours(24),
                        ]);
                    }
                }
            });

            return redirect()->back()->with('success', 'Бронирование успешно создано!');
        } catch (ValidationException $e) {
            throw $e;
        } catch (\Exception $e) {
            return back()->withErrors(['error' => $e->getMessage()]);
        }
    }

    public function destroy(Booking $booking, Request $request)
    {
        if ($booking->user_id !== Auth::id()) {
            abort(403, 'Недостаточно прав для отмены этой брони');
        }

        try {
            if (! $booking->canBeCancelled()) {
                return back()->with('error', 'Отменить бронь можно не позднее чем за 24 часа до её начала');
            }

            $reason = $request->input('reason', BookingCancellationReasons::USER_REQUEST);

            $booking->cancel($reason);
            $booking->refresh();

            $group = Booking::where('user_id', $booking->user_id)
                ->where('building_id', $booking->building_id)
                ->where('booking_date', $booking->booking_date)
                ->where('booking_end_date', $booking->booking_end_date)
                ->where('created_at', $booking->created_at)
                ->get();

            $totalRefunded = $group->sum('refund_amount');

            $message = 'Бронь отменена';

            if ($totalRefunded > 0) {
                $message .= '. Средства возвращены на баланс ('.
                    number_format($totalRefunded, 2).' ₽)';
            }

            return back()->with('success', $message);
        } catch (\Exception $e) {
            return back()->with('error', 'Ошибка отмены: '.$e->getMessage());
        }
    }

    public function pay(Booking $booking, Request $request)
    {
        if ($booking->user_id !== Auth::id()) {
            abort(403, 'Недостаточно прав для оплаты этой брони');
        }

        try {
            $description = $request->input('description', 'Оплата через баланс');

            $booking->pay($description);

            return back()->with('success', 'Бронь успешно оплачена!');
        } catch (\Exception $e) {
            return back()->withErrors(['error' => 'Ошибка оплаты: '.$e->getMessage()]);
        }
    }
}
