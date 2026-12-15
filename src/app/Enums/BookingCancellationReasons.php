<?php

namespace App\Enums;

class BookingCancellationReasons
{
    const USER_REQUEST = 'По желанию клиента';

    const BUILDING_UNAVAILABLE = 'Постройка выведена из эксплуатации';

    const ADMIN_CANCELLATION = 'Отменено администратором';

    public static function all(): array
    {
        return [
            self::USER_REQUEST,
            self::BUILDING_UNAVAILABLE,
            self::ADMIN_CANCELLATION,
        ];
    }

    public static function getDisplayText(string $reason): string
    {
        $texts = [
            self::USER_REQUEST => 'Отменено пользователем',
            self::BUILDING_UNAVAILABLE => 'Отменено системой',
            self::ADMIN_CANCELLATION => 'Отменено администратором',
        ];

        return $texts[$reason] ?? $reason;
    }
}
