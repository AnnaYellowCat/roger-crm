<?php

namespace Tests\Feature;

use App\Enums\BuildingType;
use App\Models\Building;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Tests\TestCase;

class MapUpdateValidationTest extends TestCase
{
    use RefreshDatabase;

    protected function tearDown(): void
    {
        Carbon::setTestNow();
        parent::tearDown();
    }

    public function test_update_rejects_capacity_change_with_active_bookings(): void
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
        $seat = $building->seats()->first();

        $this->actingAs($user)->post('/bookings', [
            'seat_ids' => [$seat->id],
            'booking_date' => '2026-01-12 10:00:00',
            'booking_end_date' => '2026-01-12 11:00:00',
            'auto_pay' => false,
        ])->assertRedirect();

        $this->actingAs($user)->put("/buildings/{$building->id}", [
            'capacity' => 5,
        ])->assertSessionHas('error');

        $this->assertEquals(2, $building->refresh()->capacity);
        $this->assertCount(2, $building->seats);
    }

    public function test_update_recreates_seats_when_capacity_changes_without_active_bookings(): void
    {
        $user = User::factory()->create();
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

        $this->actingAs($user)->put("/buildings/{$building->id}", [
            'capacity' => 4,
        ])->assertRedirect()->assertSessionHasNoErrors();

        $building->refresh();
        $this->assertEquals(4, $building->capacity);
        $this->assertCount(4, $building->seats);
    }

    public function test_update_resets_price_per_night_for_non_cottage(): void
    {
        $user = User::factory()->create();
        $building = Building::create([
            'type' => BuildingType::COTTAGE->value,
            'name' => 'Коттедж',
            'description' => null,
            'price_per_hour' => 100,
            'price_per_night' => 500,
            'capacity' => 1,
            'left_position' => 0,
            'top_position' => 0,
            'is_available' => true,
        ]);

        $this->actingAs($user)->put("/buildings/{$building->id}", [
            'type' => 'gazebo',
        ])->assertRedirect();

        $building->refresh();
        $this->assertEquals(BuildingType::GAZEBO, $building->type);
        $this->assertEquals(0.0, (float) $building->price_per_night);
    }

    public function test_update_rejects_cottage_without_price_per_night(): void
    {
        $user = User::factory()->create();
        $building = Building::create([
            'type' => BuildingType::COTTAGE->value,
            'name' => 'Коттедж',
            'description' => null,
            'price_per_hour' => 100,
            'price_per_night' => 0,
            'capacity' => 1,
            'left_position' => 0,
            'top_position' => 0,
            'is_available' => true,
        ]);

        $this->actingAs($user)->put("/buildings/{$building->id}", [
            'price_per_night' => 0,
        ])->assertSessionHas('error');
    }
}
