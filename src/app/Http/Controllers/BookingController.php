<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use App\Models\Seat;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class BookingController extends Controller
{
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
            ]);

            $user = Auth::user();
            if (! $user) {
                return response()->json(['error' => 'Пользователь не аутентифицирован'], 401);
            }

            $bookings = [];
            $failedSeats = [];
            $totalAmount = 0;

            DB::transaction(function () use ($validated, $user, &$bookings, &$failedSeats, &$totalAmount) {
                foreach ($validated['seat_ids'] as $seatId) {
                    $seat = Seat::with('building')->where('id', $seatId)->lockForUpdate()->first();
                    if (! $seat) {
                        $failedSeats[] = $seatId;

                        continue;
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
                        $failedSeats[] = $seatId;

                        continue;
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

                    $dayCost = $dayHours * $pricePerHour * $seat->building->capacity;
                    $overnightCost = $overnightCount * $pricePerNight * $seat->building->capacity;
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
                        'status' => 'active',
                        'payment_status' => 'pending',
                    ]);

                    $bookings[] = $booking;
                    $totalAmount += $finalPrice;
                }
            });

            if (count($failedSeats) > 0) {
                return response()->json([
                    'error' => 'Некоторые места уже заняты',
                    'failed_seats' => $failedSeats,
                    'successful_bookings' => $bookings,
                ], 400);
            }

            return response()->json([
                'success' => true,
                'message' => count($bookings) > 1 ? 'Бронирования созданы' : 'Бронирование создано',
                'bookings' => $bookings,
                'total_amount' => $totalAmount,
            ]);

        } catch (ValidationException $e) {
            return response()->json([
                'error' => 'Ошибка валидации',
                'errors' => $e->errors(),
            ], 422);
        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Ошибка бронирования: '.$e->getMessage(),
                'trace' => config('app.debug') ? $e->getTraceAsString() : null,
            ], 500);
        }
    }
}
