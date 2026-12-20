<?php

namespace Tests\Feature;

use App\Enums\BuildingType;
use App\Models\Booking;
use App\Models\Building;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class BookingPriceCalculationTest extends TestCase
{
    use RefreshDatabase;

    public function test_gazebo_booking_price_calculated_by_day_hours(): void
    {
        $user = User::factory()->create(['balance' => 0]);

        $building = Building::create([
            'type' => BuildingType::GAZEBO->value,
            'name' => 'Тестовая беседка',
            'description' => 'Описание',
            'price_per_hour' => 100,
            'price_per_night' => 0,
            'capacity' => 2,
            'left_position' => 10,
            'top_position' => 10,
            'is_available' => true,
        ]);

        $seats = $building->seats()->get();
        $this->assertCount(2, $seats);

        $start = now()->addDays(2)->setTime(10, 0, 0);
        $end = now()->addDays(2)->setTime(13, 0, 0);

        $response = $this->actingAs($user)->post('/bookings', [
            'building_id' => $building->id,
            'seat_ids' => $seats->pluck('id')->all(),
            'booking_date' => $start->format('Y-m-d H:i:s'),
            'booking_end_date' => $end->format('Y-m-d H:i:s'),
            'include_overnight' => false,
            'auto_pay' => false,
        ]);

        $response->assertRedirect();
        $response->assertSessionHasNoErrors();

        $this->assertDatabaseCount('bookings', 2);
        $this->assertDatabaseCount('booking_seat', 2);

        foreach (Booking::all() as $booking) {
            $this->assertEquals(300.0, (float) $booking->total_price);
            $this->assertEquals('active', $booking->status);
            $this->assertEquals('pending', $booking->payment_status);
        }

        $this->assertEquals(0.0, (float) $user->refresh()->balance);
    }

    public function test_cottage_booking_includes_overnight_price(): void
    {
        $user = User::factory()->create();

        $building = Building::create([
            'type' => BuildingType::COTTAGE->value,
            'name' => 'Тестовый коттедж',
            'description' => 'Описание',
            'price_per_hour' => 100,
            'price_per_night' => 500,
            'capacity' => 1,
            'left_position' => 10,
            'top_position' => 10,
            'is_available' => true,
        ]);

        $seat = $building->seats()->first();

        $start = now()->addDays(2)->setTime(22, 0, 0);
        $end = now()->addDays(3)->setTime(10, 0, 0);

        $this->actingAs($user)->post('/bookings', [
            'building_id' => $building->id,
            'seat_ids' => [$seat->id],
            'booking_date' => $start->format('Y-m-d H:i:s'),
            'booking_end_date' => $end->format('Y-m-d H:i:s'),
            'include_overnight' => true,
            'total_overnights' => 1,
            'auto_pay' => false,
        ])->assertRedirect()->assertSessionHasNoErrors();

        $this->assertDatabaseHas('bookings', [
            'user_id' => $user->id,
            'total_price' => 800.00,
        ]);
    }

    public function test_cannot_book_occupied_seat_for_overlapping_period(): void
    {
        $user = User::factory()->create();

        $building = Building::create([
            'type' => BuildingType::GAZEBO->value,
            'name' => 'Беседка',
            'description' => null,
            'price_per_hour' => 100,
            'price_per_night' => 0,
            'capacity' => 1,
            'left_position' => 0,
            'top_position' => 0,
            'is_available' => true,
        ]);

        $seat = $building->seats()->first();
        $start = now()->addDays(2)->setTime(10, 0, 0);
        $end = now()->addDays(2)->setTime(12, 0, 0);

        $this->actingAs($user)->post('/bookings', [
            'seat_ids' => [$seat->id],
            'booking_date' => $start->format('Y-m-d H:i:s'),
            'booking_end_date' => $end->format('Y-m-d H:i:s'),
            'auto_pay' => false,
        ])->assertSessionHasNoErrors();

        $this->actingAs($user)->post('/bookings', [
            'seat_ids' => [$seat->id],
            'booking_date' => $start->format('Y-m-d H:i:s'),
            'booking_end_date' => $end->format('Y-m-d H:i:s'),
            'auto_pay' => false,
        ])->assertSessionHasErrors('error');

        $this->assertDatabaseCount('bookings', 1);
    }
}
