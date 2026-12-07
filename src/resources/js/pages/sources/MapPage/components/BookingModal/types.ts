import { IBuilding, IOffer, ISeat } from "@/pages/sources/common";

export interface IBookingFormData {
    building_id: number;
    seat_ids: number[];
    booking_date: string;
    booking_end_date: string;
    include_overnight: boolean;
    total_overnights?: number;
    offer_id?: number | null;
    auto_pay?: boolean;
}

export interface IAvailableSeat extends ISeat {
    is_booked?: boolean;
}

export interface IOccupiedPeriod {
    id: number;
    start: string;
    end: string;
    seat_ids: number[];
    seat_names?: string[];
    user?: {
        id: number;
        name: string;
    };
    total_price?: number;
    payment_status?: string;
}

export interface IDateRange {
    startDate: Date | null;
    endDate: Date | null;
    startTime: number;
    endTime: number;
}

export interface IOccupiedPeriodsData {
    occupied_periods: IOccupiedPeriod[];
    building: IBuilding;
    total_occupied_periods: number;
}

export interface ITimeSlot {
    hour: number;
    label: string;
    isAvailable: boolean;
    isSelected?: boolean;
}

export interface BookingStep {
    id: 'date' | 'time' | 'seats' | 'confirm';
    title: string;
    description: string;
}

export interface IBookingContext {
    building: IBuilding;
    selectedDate: Date | null;
    startTime: number | null;
    endTime: number | null;
    selectedSeats: IAvailableSeat[];
    includeOvernight: boolean;
    availableOffers: IOffer[];
    selectedOffer: IOffer | null;
    userBalance: number;
    steps: BookingStep[];
    currentStep: number;
    availableSeats: IAvailableSeat[];
    isLoading: boolean;
    validationErrors: Record<string, string>;
}

export interface IPoolBookingData {
    date: Date;
    startHour: number;
    endHour: number;
    selectedSeats: number[];
}

export interface IGazeboBookingData {
    date: Date;
    startHour: number;
    endHour: number;
}

export interface ICottageBookingData {
    startDate: Date;
    endDate: Date;
    includeOvernight: boolean;
}

export type BookingDataType = 
    | IPoolBookingData 
    | IGazeboBookingData 
    | ICottageBookingData;