<?php

namespace Tests\Feature;

use App\Enums\BuildingType;
use App\Models\Booking;
use App\Models\Building;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class ProfilePageTest extends TestCase
{
    use RefreshDatabase;

    protected function tearDown(): void
    {
        Carbon::setTestNow();
        parent::tearDown();
    }

    public function test_profile_stats_are_calculated_correctly(): void
    {
        Carbon::setTestNow(Carbon::parse('2026-01-10 10:00:00'));

        $user = User::factory()->create(['balance' => 500]);
        $building = $this->createGazebo();

        $pending = $this->makeBooking($user, $building, '2026-01-12 10:00:00', '2026-01-12 11:00:00', paid: false);
        $paid = $this->makeBooking($user, $building, '2026-01-13 10:00:00', '2026-01-13 11:00:00', paid: true);
        $cancelled = $this->makeBooking($user, $building, '2026-01-14 10:00:00', '2026-01-14 11:00:00', paid: false);
        $cancelled->update([
            'status' => 'cancelled',
            'cancelled_at' => now(),
            'cancellation_reason' => 'По желанию клиента',
        ]);

        $response = $this->actingAs($user)->get('/profile');

        $response->assertOk();
        $response->assertInertia(fn (Assert $page) => $page
            ->component('ProfilePage')
            ->where('stats.active_bookings', 2)
            ->where('stats.total_bookings', 3)
            ->where('stats.cancelled_bookings', 1)
            ->where('stats.balance', '400.00')
            ->where('stats.pending_payments', 100)
            ->where('stats.total_spent', 100)
        );
    }

    public function test_profile_returns_last_five_transactions_with_booking_building(): void
    {
        Carbon::setTestNow(Carbon::parse('2026-01-10 10:00:00'));

        $user = User::factory()->create(['balance' => 1000]);
        $building = $this->createGazebo();
        $booking = $this->makeBooking($user, $building, '2026-01-12 10:00:00', '2026-01-12 11:00:00', paid: true);

        for ($i = 1; $i <= 6; $i++) {
            $user->deposit(100, "Пополнение #{$i}");
        }

        $response = $this->actingAs($user)->get('/profile');

        $response->assertOk();
        $response->assertInertia(fn (Assert $page) => $page
            ->has('recentTransactions', 5)
        );
    }

    public function test_profile_requires_auth(): void
    {
        $this->get('/profile')->assertRedirect('/login');
    }

    private function createGazebo(): Building
    {
        return Building::create([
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
    }

    private function makeBooking(User $user, Building $building, string $start, string $end, bool $paid): Booking
    {
        $seat = $building->seats()->first();

        $this->actingAs($user)->post('/bookings', [
            'seat_ids' => [$seat->id],
            'booking_date' => $start,
            'booking_end_date' => $end,
            'auto_pay' => $paid,
        ])->assertRedirect();

        return Booking::where('user_id', $user->id)->latest('id')->firstOrFail();
    }
}
