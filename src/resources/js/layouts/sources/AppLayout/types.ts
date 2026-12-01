import { PageProps } from '@inertiajs/core';

export interface AppLayoutProps {
    children: React.ReactNode;
};

export interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
    roles: Role[];
};

export interface Role {
    id: number;
    name: string;
    guard_name: string;
    created_at: string;
    updated_at: string;
};

export interface CurrentPageProps extends PageProps {
    auth: {
        user: User;
    };
};
