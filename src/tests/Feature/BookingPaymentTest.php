<?php

namespace Tests\Feature;

use App\Enums\BuildingType;
use App\Models\Booking;
use App\Models\Building;
use App\Models\Transaction;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class BookingPaymentTest extends TestCase
{
    use RefreshDatabase;

    public function test_auto_pay_deducts_total_amount_and_creates_single_transaction(): void
    {
        $user = User::factory()->create(['balance' => 1000]);

        $building = Building::create([
            'type' => BuildingType::GAZEBO->value,
            'name' => 'Беседка',
            'description' => null,
            'price_per_hour' => 150,
            'price_per_night' => 0,
            'capacity' => 2,
            'left_position' => 0,
            'top_position' => 0,
            'is_available' => true,
        ]);

        $seats = $building->seats()->get();
        $start = now()->addDays(2)->setTime(10, 0, 0);
        $end = now()->addDays(2)->setTime(12, 0, 0);

        $this->actingAs($user)->post('/bookings', [
            'seat_ids' => $seats->pluck('id')->all(),
            'booking_date' => $start->format('Y-m-d H:i:s'),
            'booking_end_date' => $end->format('Y-m-d H:i:s'),
            'auto_pay' => true,
        ])->assertRedirect()->assertSessionHasNoErrors();

        $this->assertEquals(400.0, (float) $user->refresh()->balance);
        $this->assertDatabaseCount('transactions', 1);
        $this->assertEquals(-600.0, (float) Transaction::first()->amount);
        $this->assertEquals('payment', Transaction::first()->type);

        $this->assertDatabaseCount('bookings', 2);
        foreach (Booking::all() as $booking) {
            $this->assertEquals('paid', $booking->payment_status);
            $this->assertEquals(300.0, (float) $booking->amount_paid);
        }
    }

    public function test_insufficient_balance_rolls_back_booking(): void
    {
        $user = User::factory()->create(['balance' => 100]);

        $building = Building::create([
            'type' => BuildingType::GAZEBO->value,
            'name' => 'Беседка',
            'description' => null,
            'price_per_hour' => 150,
            'price_per_night' => 0,
            'capacity' => 2,
            'left_position' => 0,
            'top_position' => 0,
            'is_available' => true,
        ]);

        $seats = $building->seats()->get();
        $start = now()->addDays(2)->setTime(10, 0, 0);
        $end = now()->addDays(2)->setTime(12, 0, 0);

        $this->actingAs($user)->post('/bookings', [
            'seat_ids' => $seats->pluck('id')->all(),
            'booking_date' => $start->format('Y-m-d H:i:s'),
            'booking_end_date' => $end->format('Y-m-d H:i:s'),
            'auto_pay' => true,
        ])->assertSessionHasErrors('error');

        $this->assertDatabaseCount('bookings', 0);
        $this->assertDatabaseCount('transactions', 0);
        $this->assertEquals(100.0, (float) $user->refresh()->balance);
    }

    public function test_pay_existing_booking_via_route(): void
    {
        $user = User::factory()->create(['balance' => 1000]);

        $building = Building::create([
            'type' => BuildingType::GAZEBO->value,
            'name' => 'Беседка',
            'description' => null,
            'price_per_hour' => 200,
            'price_per_night' => 0,
            'capacity' => 1,
            'left_position' => 0,
            'top_position' => 0,
            'is_available' => true,
        ]);

        $seat = $building->seats()->first();
        $start = now()->addDays(2)->setTime(10, 0, 0);
        $end = now()->addDays(2)->setTime(11, 0, 0);

        $this->actingAs($user)->post('/bookings', [
            'seat_ids' => [$seat->id],
            'booking_date' => $start->format('Y-m-d H:i:s'),
            'booking_end_date' => $end->format('Y-m-d H:i:s'),
            'auto_pay' => false,
        ])->assertSessionHasNoErrors();

        $booking = Booking::firstOrFail();
        $this->assertEquals('pending', $booking->payment_status);

        $this->actingAs($user)->post("/bookings/{$booking->id}/pay")
            ->assertRedirect()
            ->assertSessionHasNoErrors();

        $this->assertEquals(800.0, (float) $user->refresh()->balance);
        $this->assertEquals('paid', $booking->refresh()->payment_status);
        $this->assertEquals(200.0, (float) $booking->amount_paid);
        $this->assertDatabaseCount('transactions', 1);
    }

    public function test_pay_already_paid_booking_returns_error(): void
    {
        $user = User::factory()->create(['balance' => 1000]);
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
        $end = now()->addDays(2)->setTime(11, 0, 0);

        $this->actingAs($user)->post('/bookings', [
            'seat_ids' => [$seat->id],
            'booking_date' => $start->format('Y-m-d H:i:s'),
            'booking_end_date' => $end->format('Y-m-d H:i:s'),
            'auto_pay' => true,
        ])->assertRedirect();

        $booking = Booking::firstOrFail();
        $balance = (float) $user->refresh()->balance;

        $this->actingAs($user)->post("/bookings/{$booking->id}/pay")
            ->assertSessionHasErrors('error');

        $this->assertEquals($balance, (float) $user->refresh()->balance);
    }

    public function test_pay_foreign_booking_forbidden(): void
    {
        $owner = User::factory()->create(['balance' => 1000]);
        $other = User::factory()->create(['balance' => 1000]);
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
        $end = now()->addDays(2)->setTime(11, 0, 0);

        $this->actingAs($owner)->post('/bookings', [
            'seat_ids' => [$seat->id],
            'booking_date' => $start->format('Y-m-d H:i:s'),
            'booking_end_date' => $end->format('Y-m-d H:i:s'),
            'auto_pay' => false,
        ])->assertRedirect();

        $booking = Booking::firstOrFail();

        $this->actingAs($other)->post("/bookings/{$booking->id}/pay")
            ->assertForbidden();
    }
}
