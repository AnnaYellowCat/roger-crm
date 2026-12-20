<?php

namespace Tests\Feature;

use App\Enums\BuildingType;
use App\Models\Building;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Tests\TestCase;

class OccupiedPeriodsTest extends TestCase
{
    use RefreshDatabase;

    protected function tearDown(): void
    {
        Carbon::setTestNow();
        parent::tearDown();
    }

    public function test_gazebo_occupied_periods_endpoint(): void
    {
        Carbon::setTestNow(Carbon::parse('2026-01-10 10:00:00'));
        $user = User::factory()->create(['balance' => 1000]);
        $building = $this->createBuilding(BuildingType::GAZEBO->value, capacity: 2, pricePerHour: 100);

        $seats = $building->seats()->get();
        $this->actingAs($user)->post('/bookings', [
            'seat_ids' => $seats->pluck('id')->all(),
            'booking_date' => '2026-01-15 10:00:00',
            'booking_end_date' => '2026-01-15 12:00:00',
            'auto_pay' => false,
        ])->assertRedirect();

        $response = $this->actingAs($user)
            ->get("/buildings/{$building->id}/occupied-gazebo-periods?date=2026-01-15");

        $response->assertOk()->assertJsonPath('success', true);
        $this->assertCount(1, $response->json('occupied_periods'));
        $this->assertEquals(2, $response->json('occupied_periods.0.booked_seats_count'));
        $this->assertTrue($response->json('occupied_periods.0.is_full_gazebo'));
    }

    public function test_pool_occupied_periods_endpoint(): void
    {
        Carbon::setTestNow(Carbon::parse('2026-01-10 10:00:00'));
        $user = User::factory()->create(['balance' => 1000]);
        $building = $this->createBuilding(BuildingType::POOL->value, capacity: 2, pricePerHour: 100);

        $seat = $building->seats()->first();
        $this->actingAs($user)->post('/bookings', [
            'seat_ids' => [$seat->id],
            'booking_date' => '2026-01-15 10:00:00',
            'booking_end_date' => '2026-01-15 12:00:00',
            'auto_pay' => false,
        ])->assertRedirect();

        $response = $this->actingAs($user)
            ->get("/buildings/{$building->id}/occupied-pool-periods?date=2026-01-15");

        $response->assertOk()->assertJsonPath('success', true);
        $this->assertCount(1, $response->json('occupied_periods'));
        $this->assertCount(1, $response->json('occupied_periods.0.seat_ids'));
        $this->assertCount(2, $response->json('all_seats'));
    }

    public function test_cottage_occupied_periods_endpoint(): void
    {
        Carbon::setTestNow(Carbon::parse('2026-01-10 10:00:00'));
        $user = User::factory()->create(['balance' => 5000]);
        $building = $this->createBuilding(BuildingType::COTTAGE->value, capacity: 1, pricePerHour: 100, pricePerNight: 500);

        $seat = $building->seats()->first();
        $this->actingAs($user)->post('/bookings', [
            'seat_ids' => [$seat->id],
            'booking_date' => '2026-01-15 10:00:00',
            'booking_end_date' => '2026-01-16 10:00:00',
            'include_overnight' => true,
            'auto_pay' => false,
        ])->assertRedirect();

        $response = $this->actingAs($user)
            ->get("/buildings/{$building->id}/occupied-cottage-periods?month=1&year=2026");

        $response->assertOk()->assertJsonPath('success', true);
        $this->assertCount(1, $response->json('occupied_periods'));
        $this->assertEquals(1, $response->json('occupied_periods.0.occupied_seats'));
    }

    private function createBuilding(string $type, int $capacity, float $pricePerHour, float $pricePerNight = 0): Building
    {
        return Building::create([
            'type' => $type,
            'name' => 'Объект',
            'description' => null,
            'price_per_hour' => $pricePerHour,
            'price_per_night' => $pricePerNight,
            'capacity' => $capacity,
            'left_position' => 0,
            'top_position' => 0,
            'is_available' => true,
        ]);
    }
}
