import { PaginatedTransactions, PaginatedBookings } from "./types";

export const generatePageNumbers = (obj: PaginatedTransactions | PaginatedBookings) => {
    const currentPage = obj.current_page;
    const lastPage = obj.last_page;
    const delta = 2;
    const range = [];

    for (let i = Math.max(2, currentPage - delta); i <= Math.min(lastPage - 1, currentPage + delta); i++) {
        range.push(i);
    }

    if (currentPage - delta > 2) range.unshift('...');

    if (currentPage + delta < lastPage - 1) range.push('...');

    range.unshift(1);
    if (lastPage > 1) range.push(lastPage);

    return range;
};
