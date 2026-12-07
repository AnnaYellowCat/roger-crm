import { PageProps } from '@inertiajs/core';
import { BuildingType, IBuilding, IOffer, ISeat } from '../common';

export interface MapPageProps extends PageProps {
    buildings: IBuilding[];
}

export interface SeatsModalProps {
    building: IBuilding;
    isOpen: boolean;
    onClose: () => void;
    onBookingSuccess: (updatedSeats: ISeat[]) => void;
}

export interface RentalItemProps {
    building: IBuilding;
    onDragStart: (building: IBuilding) => void;
    onEdit: (building: IBuilding) => void;
    onDelete: (building: IBuilding) => void;
    onShowSeats: (building: IBuilding) => void;
}

export interface MapSidebarProps {
    buildings: IBuilding[];
    draggedBuilding: IBuilding | null;
    showModal: boolean;
    editingBuilding: IBuilding | null;
    onDragStart: (building: IBuilding) => void;
    onEdit: (building: IBuilding) => void;
    onDelete: (building: IBuilding) => void;
    onCreate: () => void;
    onModalSubmit: (data: IBuildingFormData) => void;
    onModalCancel: () => void;
}

export interface BuildingFormProps {
    building: IBuilding | null;
    onSubmit: (data: IBuildingFormData) => void;
    onCancel: () => void;
}

export interface PromoCodeResponse {
    success: boolean;
    message?: string;
    offer?: IOffer;
    discount_amount?: number;
}

export interface IBuildingFormData {
    type: BuildingType;
    name: string;
    description: string;
    price_per_night: number;
    price_per_hour: number;
    capacity: number;
    left_position: number;
    top_position: number;
    is_available: boolean;
}
