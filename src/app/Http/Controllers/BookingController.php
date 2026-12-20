<?php

namespace App\Http\Controllers;

use App\Enums\BookingCancellationReasons;
use App\Enums\BookingStatus;
use App\Enums\PaymentStatus;
use App\Models\Booking;
use App\Models\Building;
use App\Models\Seat;
use App\Models\User;
use Carbon\Carbon;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;

class BookingController extends Controller
{
    public function index()
    {
        /** @var User $user */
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

            /** @var User $user */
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
                        throw new Exception('Место не найдено');
                    }

                    $building = $seat->building;
                    if (! $building || $building->trashed() || ! $building->is_available || ! $seat->is_available) {
                        throw new Exception('Место недоступно для бронирования');
                    }

                    $existingBooking = Booking::where('building_id', $seat->building_id)
                        ->where('status', BookingStatus::ACTIVE)
                        ->whereHas('seats', fn ($q) => $q->where('seats.id', $seatId))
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
                        throw new Exception('Место уже занято на выбранное время. Выберите другое время или место.');
                    }

                    $start = Carbon::parse($validated['booking_date']);
                    $end = Carbon::parse($validated['booking_end_date']);

                    $dayHours = 0;
                    $overnightCount = 0;
                    $pricePerHour = $seat->price;
                    $pricePerNight = $building->price_per_night ?? 0;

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
                        'offer_id' => $validated['offer_id'] ?? null,
                        'seat_ids' => [$seatId],
                        'seat_count' => 1,
                        'booking_date' => $validated['booking_date'],
                        'booking_end_date' => $validated['booking_end_date'],
                        'include_overnight' => $overnightCount > 0,
                        'total_day_hours' => $dayHours,
                        'total_overnights' => $overnightCount,
                        'original_price' => $finalPrice,
                        'discount_amount' => 0,
                        'total_price' => $finalPrice,
                        'status' => BookingStatus::ACTIVE,
                        'payment_status' => PaymentStatus::PENDING,
                    ]);

                    $booking->seats()->attach($seatId);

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
                        throw new Exception('Недостаточно средств на балансе для автоматической оплаты');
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
                            'payment_status' => PaymentStatus::PAID,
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
        } catch (Exception $e) {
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
        } catch (Exception $e) {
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
        } catch (Exception $e) {
            return back()->withErrors(['error' => 'Ошибка оплаты: '.$e->getMessage()]);
        }
    }

    public function getOccupiedCottagePeriods(Request $request, Building $building)
    {
        try {
            $validated = $request->validate([
                'month' => 'nullable|integer|min:1|max:12',
                'year' => 'nullable|integer|min:2023|max:2030',
            ]);

            $month = $validated['month'] ?? null;
            $year = $validated['year'] ?? null;

            $query = Booking::where('building_id', $building->id)->where('status', 'active')->with('seats');

            if ($month && $year) {
                $startDate = Carbon::create($year, $month, 1)->startOfMonth();
                $endDate = Carbon::create($year, $month, 1)->endOfMonth();

                $query->where(function ($q) use ($startDate, $endDate) {
                    $q->whereBetween('booking_date', [$startDate, $endDate])
                        ->orWhereBetween('booking_end_date', [$startDate, $endDate])
                        ->orWhere(function ($inner) use ($startDate, $endDate) {
                            $inner->where('booking_date', '<', $startDate)->where('booking_end_date', '>', $endDate);
                        });
                });
            }

            $bookings = $query->get();

            $occupiedPeriods = $bookings->map(function ($booking) {
                return [
                    'id' => $booking->id,
                    'start' => $booking->booking_date->toISOString(),
                    'end' => $booking->booking_end_date->toISOString(),
                    'seat_count' => $booking->seat_count,
                    'occupied_seats' => $booking->seats->count(),
                ];
            });

            return response()->json([
                'occupied_periods' => $occupiedPeriods,
                'building' => [
                    'id' => $building->id,
                    'name' => $building->name,
                    'type' => $building->type,
                    'capacity' => $building->capacity,
                    'price_per_hour' => $building->price_per_hour,
                    'price_per_night' => $building->price_per_night,
                ],
                'total_occupied_periods' => $occupiedPeriods->count(),
                'success' => true,
            ]);

        } catch (Exception $e) {
            return response()->json([
                'error' => 'Internal server error',
                'message' => $e->getMessage(),
                'success' => false,
            ], 500);
        }
    }

    public function getOccupiedPoolPeriods(Request $request, Building $building)
    {
        try {
            $validated = $request->validate([
                'date' => 'required|date_format:Y-m-d',
            ]);

            $date = Carbon::parse($validated['date']);

            $bookings = Booking::where('building_id', $building->id)
                ->where('status', BookingStatus::ACTIVE)
                ->whereDate('booking_date', $date)
                ->with(['seats', 'user'])
                ->get();

            $allSeats = Seat::where('building_id', $building->id)
                ->orderBy('name')
                ->get()
                ->map(function ($seat) use ($date, $bookings) {
                    $hourlyOccupancy = [];
                    for ($hour = 8; $hour <= 23; $hour++) {
                        $hourStart = $date->copy()->setTime($hour, 0, 0);
                        $hourEnd = $date->copy()->setTime($hour + 1, 0, 0);

                        $isOccupied = false;
                        $bookingIds = [];

                        foreach ($bookings as $booking) {
                            if ($booking->seats->contains('id', $seat->id)) {
                                $bookingStart = Carbon::parse($booking->booking_date);
                                $bookingEnd = Carbon::parse($booking->booking_end_date);

                                if ($hourStart < $bookingEnd && $hourEnd > $bookingStart) {
                                    $isOccupied = true;
                                    $bookingIds[] = $booking->id;
                                }
                            }
                        }

                        $hourlyOccupancy[$hour] = [
                            'hour' => $hour,
                            'time_range' => sprintf('%02d:00-%02d:00', $hour, $hour + 1),
                            'is_occupied' => $isOccupied,
                            'booking_ids' => $bookingIds,
                        ];
                    }

                    return [
                        'id' => $seat->id,
                        'name' => $seat->name,
                        'price' => (float) $seat->price,
                        'description' => $seat->description,
                        'hourly_occupancy' => $hourlyOccupancy,
                        'is_fully_occupied' => collect($hourlyOccupancy)->every(fn ($hour) => $hour['is_occupied']),
                        'is_partially_occupied' => collect($hourlyOccupancy)->contains(fn ($hour) => $hour['is_occupied']),
                        'occupied_hours' => collect($hourlyOccupancy)->filter(fn ($hour) => $hour['is_occupied'])->keys()->values(),
                        'available_hours' => collect($hourlyOccupancy)->filter(fn ($hour) => ! $hour['is_occupied'])->keys()->values(),
                    ];
                });

            $occupiedPeriods = $bookings->map(function ($booking) {
                return [
                    'id' => $booking->id,
                    'start' => $booking->booking_date->toISOString(),
                    'end' => $booking->booking_end_date->toISOString(),
                    'seat_ids' => $booking->seats->pluck('id')->toArray(),
                    'seat_names' => $booking->seats->pluck('name')->toArray(),
                    'user' => $booking->user ? [
                        'id' => $booking->user->id,
                        'name' => $booking->user->name,
                    ] : null,
                    'total_price' => (float) $booking->total_price,
                    'payment_status' => $booking->payment_status,
                ];
            });

            $hourlySummary = [];
            for ($hour = 8; $hour <= 23; $hour++) {
                $hourSeats = [];
                foreach ($allSeats as $seat) {
                    $hourSeats[] = [
                        'seat_id' => $seat['id'],
                        'seat_name' => $seat['name'],
                        'is_occupied' => $seat['hourly_occupancy'][$hour]['is_occupied'],
                    ];
                }

                $occupiedCount = collect($hourSeats)->where('is_occupied', true)->count();
                $hourlySummary[$hour] = [
                    'hour' => $hour,
                    'time_range' => sprintf('%02d:00-%02d:00', $hour, $hour + 1),
                    'total_seats' => $allSeats->count(),
                    'occupied_seats' => $occupiedCount,
                    'available_seats' => $allSeats->count() - $occupiedCount,
                    'seats' => $hourSeats,
                    'is_fully_occupied' => $occupiedCount === $allSeats->count(),
                    'is_partially_occupied' => $occupiedCount > 0 && $occupiedCount < $allSeats->count(),
                    'is_available' => $occupiedCount === 0,
                ];
            }

            return response()->json([
                'success' => true,
                'date' => $date->toDateString(),
                'all_seats' => $allSeats,
                'occupied_periods' => $occupiedPeriods,
            ]);

        } catch (Exception $e) {
            return response()->json([
                'error' => 'Internal server error',
                'message' => $e->getMessage(),
                'success' => false,
            ], 500);
        }
    }

    public function getOccupiedGazeboPeriods(Request $request, Building $building)
    {
        try {
            $validated = $request->validate([
                'date' => 'required|date_format:Y-m-d',
            ]);

            $date = Carbon::parse($validated['date']);

            $bookings = Booking::where('building_id', $building->id)
                ->where('status', BookingStatus::ACTIVE)
                ->whereDate('booking_date', $date)
                ->with(['seats', 'user'])
                ->get();

            $allSeats = Seat::where('building_id', $building->id)->orderBy('name')->get();
            $totalSeatsCount = $allSeats->count();

            $hourlyOccupancy = [];
            for ($hour = 8; $hour <= 23; $hour++) {
                $hourStart = $date->copy()->setTime($hour, 0, 0);
                $hourEnd = $date->copy()->setTime($hour + 1, 0, 0);

                $occupiedSeats = collect();
                $bookingIds = [];

                foreach ($bookings as $booking) {
                    $bookingStart = Carbon::parse($booking->booking_date);
                    $bookingEnd = Carbon::parse($booking->booking_end_date);

                    if ($hourStart < $bookingEnd && $hourEnd > $bookingStart) {
                        $occupiedSeats = $occupiedSeats->merge($booking->seats);
                        $bookingIds[] = $booking->id;
                    }
                }

                $occupiedSeatsCount = $occupiedSeats->unique('id')->count();

                $hourlyOccupancy[$hour] = [
                    'hour' => $hour,
                    'time_range' => sprintf('%02d:00-%02d:00', $hour, $hour + 1),
                    'is_fully_occupied' => $totalSeatsCount > 0 && $occupiedSeatsCount === $totalSeatsCount,
                    'is_partially_occupied' => $occupiedSeatsCount > 0 && $occupiedSeatsCount < $totalSeatsCount,
                    'is_available' => $occupiedSeatsCount === 0,
                    'booking_ids' => array_values(array_unique($bookingIds)),
                ];
            }

            $grouped = $bookings->groupBy(function ($booking) {
                return $booking->booking_date->format('Y-m-d H:i:s').'|'.$booking->booking_end_date->format('Y-m-d H:i:s');
            });

            $occupiedPeriods = $grouped->map(function ($group) use ($totalSeatsCount) {
                $first = $group->first();
                $seats = $group->flatMap->seats->unique('id')->values();
                $bookedSeatsCount = $seats->count();

                return [
                    'id' => $first->id,
                    'start' => $first->booking_date->toISOString(),
                    'end' => $first->booking_end_date->toISOString(),
                    'seat_ids' => $seats->pluck('id')->toArray(),
                    'seat_names' => $seats->pluck('name')->toArray(),
                    'user' => $first->user ? ['id' => $first->user->id, 'name' => $first->user->name] : null,
                    'total_price' => (float) $group->sum('total_price'),
                    'payment_status' => $first->payment_status,
                    'is_full_gazebo' => $bookedSeatsCount === $totalSeatsCount,
                    'booked_seats_count' => $bookedSeatsCount,
                    'total_seats_count' => $totalSeatsCount,
                ];
            })->values();

            return response()->json([
                'success' => true,
                'date' => $date->toDateString(),
                'all_seats' => $allSeats,
                'occupied_periods' => $occupiedPeriods,
            ]);
        } catch (Exception $e) {
            return response()->json([
                'error' => 'Internal server error',
                'message' => $e->getMessage(),
                'success' => false,
            ], 500);
        }
    }
}
