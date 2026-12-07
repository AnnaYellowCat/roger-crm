import { useState } from 'react';
import { router } from '@inertiajs/react';
import { IBookingFormData } from './types';
import { BuildingType, IBuilding } from '@/pages/sources/common';
import { ModalOverlay, ModalContent, ModalHeader, ErrorMessage } from './styles';
import { PoolBooking, GazeboBooking, CottageBooking } from './components';

interface BookingModalProps {
    building: IBuilding;
    isOpen: boolean;
    onClose: () => void;
    onBookingSuccess: () => void;
};

const BookingModal: React.FC<BookingModalProps> = ({
    building,
    isOpen,
    onClose,
    onBookingSuccess
}) => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (formData: IBookingFormData) => {
        setIsLoading(true);
        setError(null);

        try {
            await router.post('/bookings', formData, {
                preserveScroll: true,
                onSuccess: () => {
                    onClose();
                    onBookingSuccess();
                },
                onError: (errors) => {
                    if (errors.error) setError(errors.error);
                }
            });
        } catch (err) {
            setError('Ошибка при создании бронирования');
        } finally {
            setIsLoading(false);
        }
    };

    if (!isOpen) return null;

    const renderBookingForm = () => {
        const commonProps = { building, isLoading, onSubmit: handleSubmit, onClose };
        switch (building.type) {
            case BuildingType.POOL:
                return <PoolBooking {...commonProps} />;
            case BuildingType.GAZEBO:
                return <GazeboBooking {...commonProps} />;
            case BuildingType.COTTAGE:
                return <CottageBooking {...commonProps} />;
        };
    };

    return (
        <ModalOverlay onClick={onClose}>
            <ModalContent onClick={(e) => e.stopPropagation()}>
                <ModalHeader>
                    <h2>Бронирование в «{building.name}»</h2>
                </ModalHeader>
                {error && <ErrorMessage> {error} </ErrorMessage>}
                {renderBookingForm()}
            </ModalContent>
        </ModalOverlay>
    );
};

export default BookingModal;
