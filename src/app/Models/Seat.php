<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

// use Carbon\Carbon;
// use App\Enums\BookingStatus;

class Seat extends Model
{
    use HasFactory;

    protected $fillable = [
        'building_id',
        'name',
        'price',
        'is_available',
        'position_index',
    ];

    protected $casts = [
        'is_available' => 'boolean',
        'price' => 'decimal:2',
    ];

    public function building()
    {
        return $this->belongsTo(Building::class);
    }

    public function lock(): bool
    {
        return $this->update(['is_available' => false]);
    }

    public function unlock(): bool
    {
        return $this->update(['is_available' => true]);
    }
}
