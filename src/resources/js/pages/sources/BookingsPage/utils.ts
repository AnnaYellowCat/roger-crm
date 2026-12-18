import { CANCELLATION_REASONS } from "./consts";

export const getCancellationInfo = (reason: string | null) => {
    if (!reason) {
        return {
            text: 'Отменено',
            type: 'Неизвестно',
            color: '#6c757d',
        };
    }

    switch (reason) {
        case CANCELLATION_REASONS.USER_REQUEST:
            return {
                text: 'Вы отменили бронь',
                type: 'Пользователем',
                color: '#dc3545',
            };
        case CANCELLATION_REASONS.BUILDING_UNAVAILABLE:
            return {
                text: 'Постройка выведена из эксплуатации',
                type: 'Системой',
                color: '#ff9800',
            };
        case CANCELLATION_REASONS.ADMIN_CANCELLATION:
            return {
                text: 'Отменено администратором',
                type: 'Администратором',
                color: '#2196f3',
            };
        default:
            return {
                text: reason,
                type: 'Неизвестно',
                color: '#6c757d',
            };
    }
};