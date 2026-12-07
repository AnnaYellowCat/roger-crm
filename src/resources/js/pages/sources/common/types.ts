export enum BuildingType {
    GAZEBO = 'gazebo',
    COTTAGE = 'cottage',
    POOL = 'pool'
};

export enum BookingStatus {
    PENDING = 'pending',
    ACTIVE = 'active',
    CANCELLED = 'cancelled',
    COMPLETED = 'completed'
};

export enum PaymentStatus {
    PENDING = 'pending',
    PAID = 'paid',
    REFUNDED = 'refunded',
    PARTIALLY_REFUNDED = 'partially_refunded',
    FAILED = 'failed'
};

export enum TransactionType {
    TOPUP = 'topup',
    PAYMENT = 'payment',
    REFUND = 'refund',
    COMPENSATION = 'compensation',
    WITHDRAWAL = 'withdrawal'
};

export enum TransactionStatus {
    PENDING = 'pending',
    COMPLETED = 'completed',
    FAILED = 'failed',
    CANCELLED = 'cancelled'
};

export enum DiscountType {
    PERCENTAGE = 'percentage',
    FIXED_AMOUNT = 'fixed_amount'
};

export enum DiscountStatus {
    ACTIVE = 'active',
    INACTIVE = 'inactive',
    SCHEDULED = 'scheduled',
    EXPIRED =  'expired',
    USED_UP = 'used_up'
};

export enum BookingCancellationReason {
    USER_REQUEST = 'user_request',
    BUILDING_UNAVAILABLE = 'building_unavailable',
    ADMIN_CANCELLATION = 'admin_cancellation'
};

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

export interface IRole {
    id: number;
    name: string;
    guard_name: string;
    created_at: string;
    updated_at: string;
};

export interface IBuilding {
    id: number;
    type: BuildingType;
    name: string;
    description: string;
    price_per_night: number;
    price_per_hour: number;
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
    building?: IBuilding;
};

export interface IBooking {
    id: number;
    user_id?: number;
    building_id?: number;
    seat_ids: number[];
    offer_id?: number | null;
    booking_date: string;
    booking_end_date: string;
    include_overnight: boolean;
    total_day_hours: number;
    total_overnights: number;
    total_price: number;
    original_price: number;
    discount_amount: number;
    status: BookingStatus;
    cancellation_reason: BookingCancellationReason | null;
    cancelled_at: string | null;
    payment_status: PaymentStatus;
    amount_paid: number;
    paid_at: string | null;
    refund_amount: number;
    refunded_at: string | null;
    is_refundable: boolean;
    refund_deadline: string | null;
    seat_count: number;
    created_at: string;
    updated_at: string;
    building?: IBuilding;
    seats?: ISeat[];
    offer?: IOffer;
    user?: IUser;
    transactions?: ITransaction[];
};

export interface ITransaction {
    id: number;
    user_id: number;
    booking_id: number | null;
    amount: number;
    type: TransactionType;
    status: TransactionStatus;
    description: string | null;
    metadata: unknown;
    created_at: string;
    updated_at: string;
    booking?: IBooking;
    user?: IUser;
    is_positive?: boolean;
    formatted_amount?: string;
    type_label?: string;
    status_label?: string;
};

export interface IOffer {
    id: number;
    name: string;
    description: string | null;
    promo_code: string;
    discount_type: DiscountType;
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
    is_active_now?: boolean;
    is_expired?: boolean;
    is_upcoming?: boolean;
    is_fully_used?: boolean;
    uses_left?: number | null;
    usage_percentage?: number;
    discount_formatted?: string;
};

export interface IUserBalance {
    balance: number;
    formatted: string;
    has_sufficient_balance?: boolean;
};

export interface PaginatedTransactions {
    data: TransactionWithRelations[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number;
    to: number;
};

export type TransactionWithRelations = ITransaction & {
    user: IUser;
    booking?: IBooking | null;
};

export interface PaginatedBookings {
    data: IBooking[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number;
    to: number;
};
