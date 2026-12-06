export interface IUser {
    id: number;
    name: string;
    email: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
    balance: number;
    last_topup_at: string | null;
    roles: IRole[];
};

export interface ITransaction {
    id: number;
    user_id: number;
    booking_id: number | null;
    amount: number;
    type: string;
    status: string;
    description: string | null;
    metadata: any;
    created_at: string;
    updated_at: string;
    booking?: {
        id: number;
        building?: {
            id: number;
            name: string;
            type: 'gazebo' | 'cottage';
            is_available: boolean;
            deleted_at?: string | null;
        };
        seat?: {
            id: number;
            name: string;
            price: number;
            is_available: boolean;
        };
    };
};

export interface IRole {
    id: number;
    name: string;
    guard_name: string;
    created_at: string;
    updated_at: string;
};

export interface IBuilding {
    id: number;
    type: 'gazebo' | 'cottage';
    name: string;
    description: string;
    price_per_night: number;
    capacity: number;
    left_position: number;
    top_position: number;
    is_available: boolean;
    images: string[];
    seats: ISeat[];
};

export interface ISeat {
    id: number;
    building_id: number;
    name: string;
    price: number;
    is_available: boolean;
    is_booked?: boolean;
    position_index: number;
    created_at: string;
    updated_at: string;
};

export interface IBooking {
    id: number;
    user_id?: number;
    building_id?: number;
    seat_id?: number;
    offer_id?: number | null;
    building?: IBuilding & { deleted_at?: string | null };
    seat?: ISeat;
    offer?: IOffer;
    booking_date: string;
    total_price: number;
    original_price: number;
    discount_amount: number;
    status: 'active' | 'cancelled' | 'pending' | 'completed';
    cancellation_reason: string | null;
    cancelled_at: string | null;
    payment_status: 'pending' | 'paid' | 'refunded' | 'partially_refunded';
    amount_paid: number;
    paid_at: string | null;
    refund_amount: number;
    refunded_at: string | null;
    is_refundable: boolean;
    refund_deadline: string | null;
    created_at?: string;
    updated_at?: string;
    transactions?: ITransaction[];
};

export interface IOffer {
    id: number;
    name: string;
    description: string | null;
    promo_code: string;
    discount_type: 'percentage' | 'fixed_amount';
    discount_value: number;
    max_uses: number | null;
    used_count: number;
    start_date: string;
    end_date: string;
    min_order_amount: number;
    is_active: boolean;
    created_by: number;
    total_revenue_loss: number;
    created_at: string;
    updated_at: string;
    creator?: IUser;
    bookings?: IBooking[];
};
