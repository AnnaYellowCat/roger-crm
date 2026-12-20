<?php

namespace Tests\Unit;

use App\Models\Building;
use PHPUnit\Framework\TestCase;

class BuildingPriceTest extends TestCase
{
    public function test_hourly_and_overnight_price_accessors(): void
    {
        $building = new Building([
            'price_per_hour' => 150,
            'price_per_night' => 500,
        ]);

        $this->assertEquals(150.0, $building->getHourlyPrice());
        $this->assertEquals(500.0, $building->getOvernightPrice());
    }
}
