import { PageProps } from '@inertiajs/core';
import { IBooking } from '../common';

export interface BookingsPageProps extends PageProps {
    bookings: IBooking[];
}