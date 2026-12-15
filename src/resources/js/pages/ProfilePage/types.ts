import { PageProps } from '@inertiajs/core';
import { ITransaction, IUser } from '../common';

export interface ProfilePageProps extends PageProps {
    user: IUser;
    stats: {
        active_bookings: number;
        total_bookings: number;
        cancelled_bookings: number;
        balance: number;
        pending_payments: number;
        total_spent: number;
    };
    recentTransactions: ITransaction[];
}
