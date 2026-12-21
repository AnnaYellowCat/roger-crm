<?php

namespace Tests\Feature;

use App\Enums\BuildingType;
use App\Models\Building;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SeatModelTest extends TestCase
{
    use RefreshDatabase;

    public function test_lock_and_unlock_seat(): void
    {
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
        $this->assertTrue($seat->is_available);

        $seat->lock();
        $this->assertFalse($seat->refresh()->is_available);

        $seat->unlock();
        $this->assertTrue($seat->refresh()->is_available);
    }
}
