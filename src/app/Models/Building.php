<?php

namespace App\Models;

use App\Enums\BuildingType;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Building extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'type',
        'name',
        'description',
        'price_per_night',
        'price_per_hour',
        'capacity',
        'left_position',
        'top_position',
        'is_available',
        'images',
        'deletion_reason',
    ];

    protected $casts = [
        'type' => BuildingType::class,
        'images' => 'array',
        'is_available' => 'boolean',
        'price_per_night' => 'decimal:2',
        'price_per_hour' => 'decimal:2',
        'left_position' => 'integer',
        'top_position' => 'integer',
    ];

    public function seats()
    {
        return $this->hasMany(Seat::class);
    }

    public function bookings()
    {
        return $this->hasMany(Booking::class);
    }

    public function activeBookings()
    {
        return $this->hasMany(Booking::class)->where('status', 'active');
    }

    protected static function booted()
    {
        static::created(function ($building) {
            $building->generateSeats();
        });

        static::updated(function ($building) {
            if ($building->wasChanged('capacity')) {
                $building->seats()->delete();
                $building->generateSeats();
            } elseif ($building->wasChanged('price_per_hour')) {
                $building->seats()->update(['price' => $building->getHourlyPrice()]);
            }
        });
    }

    public function generateSeats()
    {
        $seats = [];

        for ($i = 1; $i <= $this->capacity; $i++) {
            $seats[] = [
                'name' => "Место {$i}",
                'price' => $this->getHourlyPrice(),
                'is_available' => true,
                'position_index' => $i,
                'created_at' => now(),
                'updated_at' => now(),
            ];
        }

        $this->seats()->createMany($seats);
    }

    public function getHourlyPrice(): float
    {
        return (float) $this->price_per_hour;
    }

    public function getOvernightPrice(): float
    {
        return (float) $this->price_per_night;
    }
}
