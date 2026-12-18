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
`;

export const Title = styled.h1`
    font-size: 2rem;
    font-weight: 700;
    color: #1a1a1a;
    margin-bottom: 2rem;
    letter-spacing: -0.025em;
`;

export const BookingHeader = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 1rem;
`;

export const BookingTitle = styled.h3`
    font-size: 1.25rem;
    font-weight: 600;
    color: #1a1a1a;
    margin: 0;
    flex: 1;
`;

export const BookingCard = styled.div<{ $status: string; $isTemporarilyInactive?: boolean }>`
    background: white;
    border: 2px solid ${props => {
        if (props.$isTemporarilyInactive) return '#17a2b8';
        return props.$status === 'active' ? '#1a1a1a' :
            props.$status === 'completed' ? '#28a745' :
                props.$status === 'cancelled' ? '#dc3545' : '#ffc107';
    }};
    border-radius: 12px;
    padding: 1.5rem;
    margin-bottom: 1rem;
    transition: all 0.2s ease;
    position: relative;

    &:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    ${props => props.$isTemporarilyInactive && `
        background-color: #f8f9fa;
    `}
`;

export const StatusBadge = styled.span<{ $status: string; $isTemporarilyInactive?: boolean }>`
    padding: 0.375rem 0.75rem;
    border-radius: 20px;
    font-size: 0.75rem;
    font-weight: 600;
    background: ${props => {
        if (props.$isTemporarilyInactive) return '#17a2b8';
        return props.$status === 'active' ? '#1a1a1a' :
            props.$status === 'completed' ? '#28a745' :
                props.$status === 'cancelled' ? '#dc3545' : '#ffc107';
    }};
    color: white;
    text-transform: uppercase;
    white-space: nowrap;
    margin-left: 0.5rem;
`;

export const BookingDetails = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1rem;
    margin-bottom: 1rem;
`;

export const DetailItem = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
`;

export const DetailLabel = styled.span`
    font-size: 0.875rem;
    color: #666;
    font-weight: 500;
`;

export const DetailValue = styled.span`
    font-size: 1rem;
    color: #1a1a1a;
    font-weight: 600;
    line-height: 1.4;
`;

export const CancellationReason = styled.div`
    background-color: #f8f9fa;
    border-left: 4px solid #dc3545;
    padding: 1rem;
    margin-top: 1rem;
    margin-bottom: 1rem;
    border-radius: 4px;

    ${DetailLabel} {
        display: block;
        margin-bottom: 0.5rem;
        font-weight: 600;
        color: #dc3545;
    }

    ${DetailValue} {
        color: #495057;
        font-weight: 400;
    }

    .cancellation-type {
        display: block;
        font-size: 0.875rem;
        color: #6c757d;
        margin-top: 0.25rem;
        font-style: italic;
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
`;

export const RefundButton = styled.button<{ $type: 'refund' | 'pay' }>`
    padding: 0.5rem 1rem;
    border-radius: 6px;
    cursor: pointer;
    font-weight: 500;
    font-size: 0.875rem;
    transition: all 0.2s ease;
    border: 1.5px solid ${props => props.$type === 'refund' ? '#28a745' : '#007bff'};
    background: ${props => props.$type === 'refund' ? 'transparent' : '#007bff'};
    color: ${props => props.$type === 'refund' ? '#28a745' : 'white'};

    &:hover {
        background: ${props => props.$type === 'refund' ? '#28a745' : '#0056b3'};
        color: white;
    }

    &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }
`;

export const StatusContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 0.5rem;
`;

export const PaymentStatusBadge = styled.span<{ $status: string }>`
    padding: 0.375rem 0.75rem;
    border-radius: 20px;
    font-size: 0.75rem;
    font-weight: 600;
    background: ${props => {
        switch (props.$status) {
            case 'paid': return '#28a745';
            case 'pending': return '#ffc107';
            case 'refunded': return '#17a2b8';
            case 'partially_refunded': return '#fd7e14';
            default: return '#6c757d';
        }
    }};
    color: white;
    text-transform: uppercase;
    white-space: nowrap;
`;

export const ActionButtons = styled.div`
    display: flex;
    gap: 0.75rem;
    margin-top: 1rem;

    @media (max-width: 768px) {
        flex-direction: column;
    }
`;

export const CancelRefundButton = styled.button<{ $type: 'refund' | 'compensation' }>`
    padding: 0.75rem 1.5rem;
    border-radius: 6px;
    cursor: pointer;
    font-weight: 600;
    font-size: 0.9rem;
    transition: all 0.2s ease;
    border: none;
    max-width: 410px;
    background: ${props => props.$type === 'refund' ? '#dc3545' : '#ff9800'};
    color: white;
    flex: 1;

    &:hover {
        background: ${props => props.$type === 'refund' ? '#c82333' : '#e68900'};
        transform: translateY(-1px);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    &:active {
        transform: translateY(0);
    }

    &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
        transform: none;
    }
`;

export const PayButton = styled.button`
    padding: 0.75rem 1.5rem;
    border-radius: 6px;
    cursor: pointer;
    font-weight: 600;
    font-size: 0.9rem;
    transition: all 0.2s ease;
    border: none;
    max-width: 200px;
    background: #007bff;
    color: white;
    flex: 1;

    &:hover {
        background: #0056b3;
        transform: translateY(-1px);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    &:active {
        transform: translateY(0);
    }

    &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
        transform: none;
    }
`;

export const CancelButton = styled.button`
    padding: 0.75rem 1.5rem;
    border-radius: 6px;
    cursor: pointer;
    font-weight: 600;
    max-width: 200px;
    font-size: 0.9rem;
    transition: all 0.2s ease;
    border: 1.5px solid #6c757d;
    background: transparent;
    color: #6c757d;
    flex: 1;

    &:hover {
        background: #6c757d;
        color: white;
        transform: translateY(-1px);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    &:active {
        transform: translateY(0);
    }

    &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
        transform: none;
    }
`;