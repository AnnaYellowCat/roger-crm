<?php

namespace App\Enums;

enum BuildingType: string
{
    case GAZEBO = 'gazebo';
    case COTTAGE = 'cottage';
    case POOL = 'pool';

    public function label(): string
    {
        return match ($this) {
            self::GAZEBO => 'Беседка',
            self::COTTAGE => 'Коттедж',
            self::POOL => 'Бассейн',
        };
    }

    public static function all(): array
    {
        return array_column(self::cases(), 'value');
    }
}
