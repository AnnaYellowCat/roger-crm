<?php

namespace App\Enums;

enum BookingStatus: string
{
    case PENDING = 'pending';
    case ACTIVE = 'active';
    case CANCELLED = 'cancelled';
    case COMPLETED = 'completed';

    public function label(): string
    {
        return match ($this) {
            self::PENDING => 'Ожидает',
            self::ACTIVE => 'Активна',
            self::CANCELLED => 'Отменена',
            self::COMPLETED => 'Завершена',
        };
    }

    public static function all(): array
    {
        return array_column(self::cases(), 'value');
    }
}
