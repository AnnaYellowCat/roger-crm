import { Link } from '@inertiajs/react';
import styled from 'styled-components';

export const PageContainer = styled.div`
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
    max-width: 800px;
    margin: 0 auto;
`;

export const Title = styled.h1`
    font-size: 2rem;
    font-weight: 700;
    color: #1a1a1a;
    margin-bottom: 2rem;
    letter-spacing: -0.025em;
    text-align: center;
`;

export const ProfileSection = styled.div`
    margin-bottom: 2rem;
    padding-bottom: 1.5rem;
    border-bottom: 2px solid #e9ecef;
    
    &:last-child {
        border-bottom: none;
        margin-bottom: 0;
    }
`;

export const SectionTitle = styled.h2`
    font-size: 1.5rem;
    font-weight: 600;
    color: #1a1a1a;
    margin-bottom: 1rem;
    letter-spacing: -0.025em;
`;

export const InfoGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1.5rem;
`;

export const InfoCard = styled.div`
    background: #f8f9fa;
    padding: 1.25rem;
    border-radius: 8px;
    border: 1px solid #e5e5e5;
`;

export const InfoLabel = styled.div`
    font-size: 0.875rem;
    color: #666;
    font-weight: 500;
    margin-bottom: 0.5rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
`;

export const InfoValue = styled.div`
    font-size: 1.125rem;
    color: #1a1a1a;
    font-weight: 600;
`;

export const RoleBadge = styled.span<{ $role: string }>`
    display: inline-block;
    padding: 0.375rem 0.75rem;
    border-radius: 20px;
    font-size: 0.75rem;
    font-weight: 600;
    background: ${props => {
        switch(props.$role) {
            case 'admin': return '#dc3545';
            case 'manager': return '#fd7e14';
            case 'customer': return '#198754';
            default: return '#6c757d';
        }
    }};
    color: white;
    text-transform: uppercase;
`;

export const QuickActions = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1rem;
    margin-top: 1.5rem;
`;

export const ActionCard = styled(Link)`
    background: white;
    border: 2px solid #1a1a1a;
    border-radius: 12px;
    padding: 1.5rem;
    text-decoration: none;
    color: #1a1a1a;
    transition: all 0.2s ease;
    text-align: center;
    
    &:hover {
        background: #1a1a1a;
        color: white;
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }
`;

export const ActionIcon = styled.div`
    font-size: 2rem;
    margin-bottom: 0.75rem;
`;

export const ActionTitle = styled.div`
    font-size: 1.125rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
`;

export const ActionDescription = styled.div`
    font-size: 0.875rem;
    color: #666;
    opacity: 0.8;
`;

export const StatsGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 1rem;
    margin-top: 1.5rem;
`;

export const StatCard = styled.div<{ $highlight?: boolean }>`
    background: ${props => props.$highlight ? '#93999e' : '#1a1a1a'};
    color: white;
    padding: 1.5rem;
    border-radius: 8px;
    text-align: center;
`;

export const StatNumber = styled.div`
    font-size: 2rem;
    font-weight: 700;
    margin-bottom: 0.5rem;
`;

export const StatLabel = styled.div`
    font-size: 0.875rem;
    opacity: 0.8;
    text-transform: uppercase;
    letter-spacing: 0.05em;
`;

// Стили для транзакций
export const TransactionList = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    margin-top: 1rem;
`;

export const TransactionItem = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem;
    background: #f8f9fa;
    border-radius: 8px;
    border-left: 4px solid #93999e;
`;

export const TransactionDate = styled.div`
    font-size: 0.75rem;
    color: #666;
    margin-top: 0.25rem;
`;

export const TransactionAmount = styled.div<{ $positive: boolean }>`
    font-size: 1.125rem;
    font-weight: 600;
    color: ${props => props.$positive ? '#198754' : '#dc3545'};
    margin-left: 1rem;
`;

export const TransactionDescription = styled.div`
    font-size: 1rem;
    color: #1a1a1a;
    font-weight: 500;
`;

export const TransactionType = styled.span<{ $type: string }>`
    display: inline-block;
    padding: 0.25rem 0.5rem;
    border-radius: 4px;
    font-size: 0.75rem;
    font-weight: 600;
    background: ${props => {
        switch(props.$type) {
            case 'topup': return '#28a745';
            case 'payment': return '#dc3545';
            case 'refund': return '#ffc107';
            case 'compensation': return '#17a2b8';
            case 'withdrawal': return '#6c757d';
            default: return '#6c757d';
        }
    }};
    color: white;
    margin-top: 0.5rem;
`;

export const TopupForm = styled.div`
    margin-top: 2rem;
    padding: 1.5rem;
    background: #f8f9fa;
    border-radius: 8px;
    border: 1px solid #dee2e6;
`;

export const TopupInput = styled.input`
    padding: 0.75rem;
    border: 1px solid #ced4da;
    border-radius: 4px;
    color: #222222;
    font-size: 1rem;
    width: 150px;
    
    &:focus {
        outline: none;
        border-color: #93999e;
        box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
    }
`;

export const TopupButton = styled.button`
    padding: 0.75rem 1.5rem;
    background: #93999e;
    color: white;
    border: none;
    border-radius: 4px;
    font-size: 1rem;
    font-weight: 500;
    cursor: pointer;
    transition: background 0.2s ease;
    
    &:hover:not(:disabled) {
        background: #54575a;
    }
    
    &:disabled {
        opacity: 0.65;
        cursor: not-allowed;
    }
`;
