import styled from 'styled-components';

export const Container = styled.div`
    padding: 2rem;
    background: #f8f9fa;
    min-height: 100vh;
`;

export const ContentCard = styled.div`
    background: white;
    border-radius: 16px;
    padding: 2rem;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    border: 1px solid #e9ecef;
`;

export const Header = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 1.5rem;
    border-bottom: 2px solid #1a1a1a;
`;

export const Title = styled.h1`
    font-size: 2rem;
    font-weight: 700;
    color: #1a1a1a;
    margin: 0;
    letter-spacing: -0.025em;
`;

export const ExportButton = styled.button`
    background: #28a745;
    color: white;
    border: none;
    padding: 0.75rem 1.5rem;
    border-radius: 8px;
    font-weight: 600;
    font-size: 0.9rem;
    cursor: pointer;
    transition: all 0.2s ease;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    
    &:hover {
        background: #218838;
        transform: translateY(-1px);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }
`;

export const StatsGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1rem;
    margin: 2rem 0;
`;

export const StatCard = styled.div`
    background: #f8f9fa;
    border: 1px solid #e5e5e5;
    border-radius: 8px;
    padding: 1.5rem;
    text-align: center;
`;

export const StatNumber = styled.div`
    font-size: 2rem;
    font-weight: 700;
    color: #1a1a1a;
    margin-bottom: 0.5rem;
`;

export const StatLabel = styled.div`
    font-size: 0.875rem;
    color: #666;
    text-transform: uppercase;
    letter-spacing: 0.05em;
`;

export const Filters = styled.div`
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
    margin-bottom: 2rem;
    padding: 1.5rem;
    background: #f8f9fa;
    border-radius: 8px;
    align-items: flex-end;
`;

export const FilterSelect = styled.select`
    padding: 0.75rem;
    border: 1px solid #ced4da;
    border-radius: 4px;
    font-size: 0.9rem;
    min-width: 200px;
    background: white;
    color: #1a1a1a;
    
    option {
        color: #1a1a1a;
        background: white;
    }
    
    &:focus {
        outline: none;
        border-color: #000000;
        box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
    }
`;

export const FilterInput = styled.input`
    padding: 0.75rem;
    border: 1px solid #ced4da;
    border-radius: 4px;
    font-size: 0.9rem;
    min-width: 150px;
    color: #1a1a1a;
    
    &::placeholder {
        color: #6c757d;
    }
    
    &:focus {
        outline: none;
        border-color: #000000;
        box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
    }
`;

export const FilterButton = styled.button<{ $variant?: 'primary' | 'secondary' }>`
    padding: 0.75rem 1.5rem;
    background: ${props => props.$variant === 'secondary' ? '#6c757d' : '#000000'};
    color: white;
    border: none;
    border-radius: 4px;
    font-size: 0.9rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease;
    
    &:hover {
        background: ${props => props.$variant === 'secondary' ? '#5a6268' : '#495057'};
        transform: translateY(-1px);
    }
`;

export const Table = styled.table`
    width: 100%;
    border-collapse: collapse;
    background: white;
    margin-bottom: 2rem;
`;

export const TableHeader = styled.thead`
    background: #f8f9fa;
`;

export const TableHeaderCell = styled.th`
    padding: 1rem 1.5rem;
    text-align: left;
    font-weight: 600;
    color: #495057;
    font-size: 0.875rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    border-bottom: 2px solid #1a1a1a;
`;

export const TableRow = styled.tr`
    border-bottom: 1px solid #e9ecef;
    transition: background-color 0.2s ease;
    
    &:hover {
        background: #f8f9fa;
    }
    
    &:last-child {
        border-bottom: none;
    }
`;

export const TableCell = styled.td`
    padding: 1.25rem 1.5rem;
    color: #495057;
    font-size: 0.9rem;
    vertical-align: top;
`;

export const TypeBadge = styled.span<{ $color: string }>`
    display: inline-block;
    padding: 0.375rem 0.75rem;
    border-radius: 20px;
    font-size: 0.75rem;
    font-weight: 600;
    background: ${props => props.$color}20;
    color: ${props => props.$color};
    border: 1px solid ${props => props.$color};
    text-transform: uppercase;
`;

export const StatusBadge = styled.span<{ $color: string }>`
    display: inline-block;
    padding: 0.375rem 0.75rem;
    border-radius: 20px;
    font-size: 0.75rem;
    font-weight: 600;
    background: ${props => props.$color}20;
    color: ${props => props.$color};
    border: 1px solid ${props => props.$color};
    text-transform: uppercase;
`;

export const AmountCell = styled(TableCell)<{ $positive: boolean }>`
    font-weight: 700;
    color: ${props => props.$positive ? '#28a745' : '#dc3545'};
    font-size: 1.125rem;
`;

export const UserCell = styled(TableCell)`
    min-width: 200px;
`;

export const DateCell = styled(TableCell)`
    min-width: 150px;
    white-space: nowrap;
`;

export const ViewButton = styled.a`
    display: inline-block;
    padding: 0.5rem 1rem;
    background: #000000;
    color: white;
    border-radius: 4px;
    text-decoration: none;
    font-size: 0.8rem;
    font-weight: 500;
    transition: all 0.2s ease;
    
    &:hover {
        background: #495057;
        transform: translateY(-1px);
    }
`;

export const SortButton = styled.button<{ $active: boolean }>`
    background: none;
    border: none;
    color: ${props => props.$active ? '#000000' : '#495057'};
    font-weight: ${props => props.$active ? '700' : '600'};
    font-size: 0.875rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 0.25rem;
    
    &:hover {
        color: #000000;
    }
    
    &::after {
        font-size: 0.75rem;
        opacity: ${props => props.$active ? '1' : '0.5'};
    }
`;

export const EmptyState = styled.div`
    text-align: center;
    padding: 3rem;
    color: #6c757d;
    
    svg {
        font-size: 3rem;
        margin-bottom: 1rem;
        opacity: 0.5;
    }
    
    h3 {
        font-size: 1.5rem;
        margin-bottom: 0.5rem;
        color: #343a40;
    }
    
    p {
        font-size: 1rem;
        opacity: 0.8;
    }
`;

export const Pagination = styled.div`
    display: flex;
    justify-content: center;
    gap: 0.5rem;
    margin-top: 2rem;
`;

export const PaginationButton = styled.a<{ $active: boolean; disabled: boolean }>`
    padding: 0.5rem 1rem;
    background: ${props => props.$active ? '#000000' : 'white'};
    color: ${props => props.$active ? 'white' : '#000000'};
    border: 1px solid #000000;
    border-radius: 4px;
    text-decoration: none;
    font-size: 0.9rem;
    font-weight: 500;
    cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
    opacity: ${props => props.disabled ? '0.5' : '1'};
    
    &:hover:not(:disabled) {
        background: ${props => props.$active ? '#495057' : '#e6f2ff'};
    }
`;
