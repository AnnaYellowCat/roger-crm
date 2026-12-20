<?php

namespace Tests\Feature;

use App\Enums\BuildingType;
use App\Models\Booking;
use App\Models\Building;
use App\Models\Transaction;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Tests\TestCase;

class BookingCancellationTest extends TestCase
{
    use RefreshDatabase;

    protected function tearDown(): void
    {
        Carbon::setTestNow();
        parent::tearDown();
    }

    public function test_paid_booking_can_be_cancelled_more_than_24h_before_start(): void
    {
        Carbon::setTestNow(Carbon::parse('2026-01-10 10:00:00'));

        $user = User::factory()->create(['balance' => 1000]);
        $building = $this->createGazebo(pricePerHour: 100, capacity: 1);
        $seat = $building->seats()->first();

        $this->actingAs($user)->post('/bookings', [
            'seat_ids' => [$seat->id],
            'booking_date' => '2026-01-12 10:00:00',
            'booking_end_date' => '2026-01-12 12:00:00',
            'auto_pay' => true,
        ])->assertRedirect()->assertSessionHasNoErrors();

        $booking = Booking::firstOrFail();
        $paid = (float) $booking->amount_paid;
        $balanceAfterPay = (float) $user->refresh()->balance;

        $this->actingAs($user)
            ->delete("/bookings/{$booking->id}", ['reason' => 'По желанию клиента'])
            ->assertRedirect()
            ->assertSessionHas('success');

        $booking->refresh();
        $this->assertEquals('cancelled', $booking->status);
        $this->assertEquals('refunded', $booking->payment_status);
        $this->assertEquals($paid, (float) $booking->refund_amount);

        $user->refresh();
        $this->assertEquals($balanceAfterPay + $paid, (float) $user->balance);

        $refundTx = Transaction::where('type', 'refund')->get();
        $this->assertCount(1, $refundTx);
        $this->assertEquals($paid, (float) $refundTx->first()->amount);
    }

    public function test_cancel_is_forbidden_less_than_24h_before_start(): void
    {
        Carbon::setTestNow(Carbon::parse('2026-01-10 10:00:00'));

        $user = User::factory()->create(['balance' => 1000]);
        $building = $this->createGazebo(pricePerHour: 100, capacity: 1);
        $seat = $building->seats()->first();

        $this->actingAs($user)->post('/bookings', [
            'seat_ids' => [$seat->id],
            'booking_date' => '2026-01-10 22:00:00',
            'booking_end_date' => '2026-01-10 23:00:00',
            'auto_pay' => true,
        ])->assertRedirect()->assertSessionHasNoErrors();

        $booking = Booking::firstOrFail();
        $balanceAfterPay = (float) $user->refresh()->balance;

        $this->actingAs($user)
            ->delete("/bookings/{$booking->id}", ['reason' => 'По желанию клиента'])
            ->assertSessionHas('error');

        $booking->refresh();
        $this->assertEquals('active', $booking->status);
        $this->assertEquals('paid', $booking->payment_status);
        $this->assertEquals($balanceAfterPay, (float) $user->refresh()->balance);
        $this->assertDatabaseCount('transactions', 1);
    }

    public function test_unpaid_booking_can_be_cancelled_without_refund(): void
    {
        Carbon::setTestNow(Carbon::parse('2026-01-10 10:00:00'));

        $user = User::factory()->create(['balance' => 500]);
        $building = $this->createGazebo(pricePerHour: 100, capacity: 1);
        $seat = $building->seats()->first();

        $this->actingAs($user)->post('/bookings', [
            'seat_ids' => [$seat->id],
            'booking_date' => '2026-01-12 10:00:00',
            'booking_end_date' => '2026-01-12 11:00:00',
            'auto_pay' => false,
        ])->assertRedirect()->assertSessionHasNoErrors();

        $booking = Booking::firstOrFail();

        $this->actingAs($user)
            ->delete("/bookings/{$booking->id}", ['reason' => 'По желанию клиента'])
            ->assertRedirect();

        $booking->refresh();
        $this->assertEquals('cancelled', $booking->status);
        $this->assertEquals('pending', $booking->payment_status);
        $this->assertEquals(0.0, (float) $booking->refund_amount);
        $this->assertEquals(500.0, (float) $user->refresh()->balance);
        $this->assertDatabaseCount('transactions', 0);
    }

    public function test_cancelling_group_refunds_all_seats_in_single_transaction(): void
    {
        Carbon::setTestNow(Carbon::parse('2026-01-10 10:00:00'));

        $user = User::factory()->create(['balance' => 1000]);
        $building = $this->createGazebo(pricePerHour: 100, capacity: 2);
        $seats = $building->seats()->get();

        $this->actingAs($user)->post('/bookings', [
            'seat_ids' => $seats->pluck('id')->all(),
            'booking_date' => '2026-01-12 10:00:00',
            'booking_end_date' => '2026-01-12 11:00:00',
            'auto_pay' => true,
        ])->assertRedirect()->assertSessionHasNoErrors();

        $this->assertDatabaseCount('bookings', 2);
        $totalPaid = (float) Booking::sum('amount_paid');

        $first = Booking::firstOrFail();

        $this->actingAs($user)
            ->delete("/bookings/{$first->id}", ['reason' => 'По желанию клиента'])
            ->assertRedirect();

        $this->assertDatabaseCount('bookings', 2);
        foreach (Booking::all() as $booking) {
            $this->assertEquals('cancelled', $booking->status);
            $this->assertEquals('refunded', $booking->payment_status);
            $this->assertEquals((float) $booking->amount_paid, (float) $booking->refund_amount);
        }

        $this->assertEquals(1000.0, (float) $user->refresh()->balance);

        $refundTxs = Transaction::where('type', 'refund')->get();
        $this->assertCount(1, $refundTxs);
        $this->assertEquals($totalPaid, (float) $refundTxs->first()->amount);
    }

    private function createGazebo(float $pricePerHour, int $capacity): Building
    {
        return Building::create([
            'type' => BuildingType::GAZEBO->value,
            'name' => 'Беседка',
            'description' => null,
            'price_per_hour' => $pricePerHour,
            'price_per_night' => 0,
            'capacity' => $capacity,
            'left_position' => 0,
            'top_position' => 0,
            'is_available' => true,
        ]);
    }
}
