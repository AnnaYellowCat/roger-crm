import { PageProps } from '@inertiajs/core';
import { ITransaction, IUser, IBooking } from '../common';

export interface IExtendedTransaction extends Omit<ITransaction, 'booking'> {
  user: IUser;
  booking?: IBooking | null;
}

export type TransactionWithRelations = ITransaction & {
  user: IUser;
  booking?: IBooking | null;
};

export interface ITypeStat {
  type: string;
  count: number;
  total: number;
}

export interface IStatusStat {
  status: string;
  count: number;
}

export interface ITransactionsStats {
  total_count: number;
  total_amount: number;
  positive_amount: number;
  negative_amount: number;
  by_type: Record<string, ITypeStat>;
  by_status: Record<string, IStatusStat>;
}

export interface TransactionsPageProps extends PageProps {
  transactions: {
    data: TransactionWithRelations[];
    links: Array<{
      url: string | null;
      label: string;
      active: boolean;
    }>;
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
  stats: ITransactionsStats;
  filters: {
    type?: string;
    status?: string;
    user_id?: string;
    date_from?: string;
    date_to?: string;
    sort?: string;
    direction?: string;
  };
  users: Array<{
    id: number;
    name: string;
    email: string;
  }>;
  types: string[];
  statuses: string[];
}
