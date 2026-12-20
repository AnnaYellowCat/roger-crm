<?php

namespace Tests\Feature;

use App\Enums\BuildingType;
use App\Models\Building;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class BookingIndexAndProfileTest extends TestCase
{
    use RefreshDatabase;

    protected function tearDown(): void
    {
        Carbon::setTestNow();
        parent::tearDown();
    }

    public function test_bookings_index_groups_seats_into_single_booking(): void
    {
        Carbon::setTestNow(Carbon::parse('2026-01-10 10:00:00'));

        $user = User::factory()->create(['balance' => 1000]);
        $building = Building::create([
            'type' => BuildingType::GAZEBO->value,
            'name' => 'Беседка',
            'description' => null,
            'price_per_hour' => 100,
            'price_per_night' => 0,
            'capacity' => 2,
            'left_position' => 0,
            'top_position' => 0,
            'is_available' => true,
        ]);
        $seats = $building->seats()->get();

        $this->actingAs($user)->post('/bookings', [
            'seat_ids' => $seats->pluck('id')->all(),
            'booking_date' => '2026-01-12 10:00:00',
            'booking_end_date' => '2026-01-12 11:00:00',
            'auto_pay' => true,
        ])->assertRedirect();

        $response = $this->actingAs($user)->get('/bookings');

        $response->assertOk();
        $response->assertInertia(fn (Assert $page) => $page
            ->component('BookingsPage')
            ->has('bookings', 1)
            ->where('bookings.0.seat_count', 2)
            ->where('bookings.0.status', 'active')
            ->where('bookings.0.payment_status', 'paid')
        );
    }

    public function test_profile_page_renders_with_stats(): void
    {
        $user = User::factory()->create(['balance' => 750]);

        $response = $this->actingAs($user)->get('/profile');

        $response->assertOk();
        $response->assertInertia(fn (Assert $page) => $page
            ->component('ProfilePage')
            ->has('user')
            ->has('stats')
        );
    }

    public function test_profile_balance_endpoint_returns_json(): void
    {
        $user = User::factory()->create(['balance' => 1234.56]);

        $response = $this->actingAs($user)->get('/profile/balance');

        $response->assertOk();
        $response->assertJsonStructure(['balance']);
        $this->assertEquals(1234.56, (float) $response->json('balance'));
    }

    public function test_api_user_balance_endpoint_returns_json(): void
    {
        $user = User::factory()->create(['balance' => 500]);

        $this->actingAs($user)
            ->get('/api/user/balance')
            ->assertOk()
            ->assertJson(['balance' => 500]);
    }
}
