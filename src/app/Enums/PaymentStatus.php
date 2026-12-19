<?php

namespace App\Enums;

enum PaymentStatus: string
{
    case PENDING = 'pending';
    case PAID = 'paid';
    case REFUNDED = 'refunded';
    case PARTIALLY_REFUNDED = 'partially_refunded';
    case FAILED = 'failed';

    public function label(): string
    {
        return match ($this) {
            self::PENDING => 'Ожидает оплаты',
            self::PAID => 'Оплачено',
            self::REFUNDED => 'Возвращено',
            self::PARTIALLY_REFUNDED => 'Частично возвращено',
            self::FAILED => 'Ошибка оплаты',
        };
    }

    public static function all(): array
    {
        return array_column(self::cases(), 'value');
    }
}
