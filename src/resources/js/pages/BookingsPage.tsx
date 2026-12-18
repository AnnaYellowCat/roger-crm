import { router, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/AppLayout';
import {
    BookingCard,
    BookingDetails,
    BookingHeader,
    BookingsPageProps,
    BookingTitle,
    CancelButton,
    ContentCard,
    DetailItem,
    DetailLabel,
    DetailValue,
    PageContainer,
    StatusBadge,
    Title,
    CancellationReason,
    PaymentStatusBadge,
    StatusContainer,
    ActionButtons,
    PayButton,
    CancelRefundButton,
} from './sources/BookingsPage';
import { IBooking } from './sources/common';

const BookingsPage: React.FC = () => {
    const { bookings } = usePage<BookingsPageProps>().props;

    const safeGet = <T,>(obj: any, path: string, defaultValue: T): T => {
        const keys = path.split('.');
        let result = obj;

        for (const key of keys) {
            if (result === null || result === undefined) return defaultValue;
            result = result[key];
        }

        return result !== undefined ? result : defaultValue;
    };

    const handleCancelBooking = (bookingId: number) => {
        router.delete(`/bookings/${bookingId}`);
    };

    const handlePayBooking = (bookingId: number) => {
        router.post(`/bookings/${bookingId}/pay`);
    };

    const handleCancelWithRefund = (bookingId: number, isCompensation: boolean = false) => {
        const actionName = isCompensation ? 'отмены с компенсацией' : 'отмены с возвратом';
        const reason = prompt(`Укажите причину ${actionName}:`);
        if (reason !== null) {
            router.delete(`/bookings/${bookingId}`, {
                data: {
                    reason: reason || 'Отмена пользователем',
                    request_refund: true,
                    is_compensation: isCompensation
                }
            });
        }
    };

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('ru-RU').format(price);
    };

    const formatBookingPeriod = (booking: IBooking) => {
        if (!booking.booking_date) return '';
        const start = new Date(booking.booking_date);
        const end = booking.booking_end_date ? new Date(booking.booking_end_date) : null;

        const datePart = start.toLocaleDateString('ru-RU');
        const startTime = start.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });

        if (end) {
            const endDatePart = end.toLocaleDateString('ru-RU');
            const endTime = end.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });

            if (start.toDateString() === end.toDateString()) {
                if (startTime !== endTime) {
                    return `${datePart} ${startTime} – ${endTime}`;
                }
                return datePart;
            }

            return `${datePart} ${startTime} – ${endDatePart} ${endTime}`;
        }

        return datePart;
    };

    const getStatusText = (status: string, isBuildingAvailable: boolean = true) => {
        const statusMap: { [key: string]: string } = {
            active: isBuildingAvailable ? 'Активна' : 'Приостановлена',
            completed: 'Завершена',
            cancelled: 'Отменена',
            pending: 'В ожидании',
        };
        return statusMap[status] || status;
    };

    const getPaymentStatusText = (paymentStatus: string) => {
        const paymentStatusMap: { [key: string]: string } = {
            pending: 'Не оплачено',
            paid: 'Оплачено',
            refunded: 'Возвращено',
            partially_refunded: 'Частично возвращено',
        };
        return paymentStatusMap[paymentStatus] || paymentStatus;
    };

    const getBuildingName = (booking: any): string => {
        return safeGet(booking, 'building.name', 'Удаленная постройка');
    };

    const getSeatName = (booking: IBooking): string => {
        const count = booking.seat_count ?? booking.seat_ids?.length ?? booking.seats?.length ?? 1;

        if (count > 1) {
            return `Все места (${count})`;
        }

        return booking.seats?.[0]?.name || safeGet(booking, 'seats.0.name', 'Место');
    };

    const getBuildingType = (booking: IBooking): string => {
        if (!booking.building) return 'Неизвестно';
        if (booking.building.type === 'gazebo') return 'Беседка';
        if (booking.building.type === 'pool') return 'Бассейн';
        return 'Домик';
    };

    const isBookingSuspended = (booking: IBooking): boolean => {
        return booking.status === 'active' &&
            !safeGet(booking, 'building.is_available', true);
    };

    const canCancelByDeadline = (booking: IBooking): boolean => {
        if ((booking as any).can_cancel !== undefined) {
            return Boolean((booking as any).can_cancel);
        }
        if (booking.refund_deadline) {
            return new Date(booking.refund_deadline).getTime() >= Date.now();
        }
        return new Date(booking.booking_date).getTime() - Date.now() >= 24 * 60 * 60 * 1000;
    };

    return (
        <AppLayout>
            <PageContainer>
                <ContentCard>
                    <Title>Мои бронирования</Title>

                    {bookings.map((booking) => {
                        const buildingIsAvailable = safeGet(booking, 'building.is_available', true);
                        const isTemporarilyInactive = isBookingSuspended(booking);
                        const statusText = getStatusText(booking.status, buildingIsAvailable);
                        const paymentStatusText = getPaymentStatusText(booking.payment_status);

                        const isPaid = booking.payment_status === 'paid';
                        const isActive = booking.status === 'active';
                        const isSuspended = isBookingSuspended(booking);
                        const canCancel = canCancelByDeadline(booking);

                        return (
                            <BookingCard key={booking.id} $status={booking.status} $isTemporarilyInactive={isTemporarilyInactive}>
                                <BookingHeader>
                                    <BookingTitle>{getBuildingName(booking)} - {getSeatName(booking)}</BookingTitle>
                                    <StatusContainer>
                                        <PaymentStatusBadge $status={booking.payment_status}>
                                            {paymentStatusText}
                                        </PaymentStatusBadge>
                                        <StatusBadge $status={booking.status} $isTemporarilyInactive={isTemporarilyInactive}>
                                            {statusText}
                                        </StatusBadge>
                                    </StatusContainer>
                                </BookingHeader>

                                <BookingDetails>
                                    <DetailItem>
                                        <DetailLabel>Тип помещения</DetailLabel>
                                        <DetailValue>{getBuildingType(booking)}</DetailValue>
                                    </DetailItem>
                                    <DetailItem>
                                        <DetailLabel>Дата брони</DetailLabel>
                                        <DetailValue>{formatBookingPeriod(booking)}</DetailValue>
                                    </DetailItem>
                                    <DetailItem>
                                        <DetailLabel>Стоимость</DetailLabel>
                                        <DetailValue>
                                            {formatPrice(booking.total_price)} ₽
                                            {booking.discount_amount > 0 && (
                                                <div style={{ fontSize: '0.875rem', color: '#28a745', marginTop: '0.25rem' }}>
                                                    Экономия: {formatPrice(booking.discount_amount)} ₽
                                                </div>
                                            )}
                                            {booking.amount_paid > 0 && (
                                                <div style={{ fontSize: '0.875rem', color: '#17a2b8', marginTop: '0.25rem' }}>
                                                    Оплачено: {formatPrice(booking.amount_paid)} ₽
                                                </div>
                                            )}
                                        </DetailValue>
                                    </DetailItem>
                                    {booking.refund_amount > 0 && (
                                        <DetailItem>
                                            <DetailLabel>Возвращено</DetailLabel>
                                            <DetailValue style={{ color: '#28a745' }}>
                                                {formatPrice(booking.refund_amount)} ₽
                                            </DetailValue>
                                        </DetailItem>
                                    )}
                                </BookingDetails>

                                {isTemporarilyInactive && (
                                    <div style={{
                                        backgroundColor: '#d1ecf1',
                                        borderLeft: '4px solid #17a2b8',
                                        padding: '1rem',
                                        marginBottom: '1rem',
                                        borderRadius: '4px'
                                    }}>
                                        <div style={{ fontWeight: 600, color: '#0c5460', marginBottom: '0.25rem' }}>
                                            Постройка временно недоступна
                                        </div>
                                        <div style={{ color: '#0c5460', fontSize: '0.875rem' }}>
                                            Ваша бронь приостановлена до восстановления доступности постройки
                                        </div>
                                    </div>
                                )}

                                <ActionButtons>
                                    {isPaid && isActive && !isSuspended && canCancel && (
                                        <CancelRefundButton
                                            onClick={() => handleCancelWithRefund(booking.id, false)}
                                            $type="refund"
                                        >
                                            Отменить бронь и вернуть средства
                                        </CancelRefundButton>
                                    )}

                                    {isPaid && isActive && isSuspended && canCancel && (
                                        <CancelRefundButton
                                            onClick={() => handleCancelWithRefund(booking.id, true)}
                                            $type="compensation"
                                        >
                                            Отменить бронь и получить компенсацию
                                        </CancelRefundButton>
                                    )}

                                    {!isPaid && isActive && (
                                        <>
                                            <PayButton onClick={() => handlePayBooking(booking.id)}>
                                                Оплатить
                                            </PayButton>
                                            {canCancel && (
                                                <CancelButton onClick={() => handleCancelBooking(booking.id)}>
                                                    Отменить бронь
                                                </CancelButton>
                                            )}
                                        </>
                                    )}

                                </ActionButtons>

                                {isActive && !canCancel && (
                                    <div style={{ marginTop: '0.75rem', color: '#dc3545', fontSize: '0.875rem', fontWeight: 500 }}>
                                        Отмена брони возможна только не позднее чем за 24 часа до её начала
                                    </div>
                                )}

                                {booking.status === 'cancelled' && booking.cancellation_reason && (
                                    <CancellationReason>
                                        <DetailLabel>Причина отмены:</DetailLabel>
                                        <DetailValue>{booking.cancellation_reason}</DetailValue>
                                    </CancellationReason>
                                )}
                            </BookingCard>
                        );
                    })}
                </ContentCard>
            </PageContainer>
        </AppLayout>
    );
};

export default BookingsPage;