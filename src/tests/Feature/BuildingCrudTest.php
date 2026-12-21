<?php

namespace Tests\Feature;

use App\Enums\BuildingType;
use App\Models\Building;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class BuildingCrudTest extends TestCase
{
    use RefreshDatabase;

    public function test_create_update_move_and_delete_building(): void
    {
        $user = User::factory()->create();
        $this->actingAs($user);

        $this->post('/buildings', [
            'type' => 'gazebo',
            'name' => 'Беседка 1',
            'description' => 'Описание',
            'price_per_hour' => 200,
            'price_per_night' => 0,
            'capacity' => 3,
            'left_position' => 10,
            'top_position' => 20,
            'is_available' => true,
        ])->assertRedirect()->assertSessionHasNoErrors();

        $building = Building::firstOrFail();
        $this->assertCount(3, $building->seats);
        $this->assertDatabaseHas('seats', [
            'building_id' => $building->id,
            'price' => 200.00,
        ]);

        $this->put("/buildings/{$building->id}", [
            'name' => 'Беседка 2',
            'price_per_hour' => 250,
            'is_available' => false,
        ])->assertRedirect()->assertSessionHasNoErrors();

        $building->refresh();
        $this->assertEquals('Беседка 2', $building->name);
        $this->assertFalse($building->is_available);
        $this->assertDatabaseHas('seats', [
            'building_id' => $building->id,
            'price' => 250.00,
            'is_available' => false,
        ]);

        $this->patch("/buildings/{$building->id}/position", [
            'left_position' => 100,
            'top_position' => 200,
        ])->assertRedirect();

        $building->refresh();
        $this->assertEquals(100, $building->left_position);
        $this->assertEquals(200, $building->top_position);

        $this->delete("/buildings/{$building->id}")
            ->assertRedirect()
            ->assertSessionHasNoErrors();

        $this->assertSoftDeleted('buildings', ['id' => $building->id]);
        $this->assertDatabaseHas('seats', [
            'building_id' => $building->id,
            'is_available' => false,
        ]);
    }

    public function test_cottage_requires_price_per_night(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)->post('/buildings', [
            'type' => 'cottage',
            'name' => 'Домик',
            'price_per_hour' => 100,
            'price_per_night' => 0,
            'capacity' => 2,
            'left_position' => 0,
            'top_position' => 0,
        ])->assertSessionHas('error');

        $this->assertDatabaseCount('buildings', 0);
    }

    public function test_cannot_book_unavailable_building(): void
    {
        $user = User::factory()->create();

        $building = Building::create([
            'type' => BuildingType::GAZEBO->value,
            'name' => 'Недоступная беседка',
            'description' => null,
            'price_per_hour' => 100,
            'price_per_night' => 0,
            'capacity' => 1,
            'left_position' => 0,
            'top_position' => 0,
            'is_available' => false,
        ]);

        $seat = $building->seats()->first();
        $start = now()->addDays(2)->setTime(10, 0, 0);
        $end = now()->addDays(2)->setTime(11, 0, 0);

        $this->actingAs($user)->post('/bookings', [
            'seat_ids' => [$seat->id],
            'booking_date' => $start->format('Y-m-d H:i:s'),
            'booking_end_date' => $end->format('Y-m-d H:i:s'),
            'auto_pay' => false,
        ])->assertSessionHasErrors('error');

        $this->assertDatabaseCount('bookings', 0);
    }
}
