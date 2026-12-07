import styled from "styled-components";

export const SidebarWrapper = styled.div`
    width: 620px;
    background: #ffffff;
    border-right: 1px solid #e5e5e5;
    padding: 1.5rem;
    height: 800px;
    overflow-y: auto;
    box-shadow: 2px 0 10px rgba(0, 0, 0, 0.08);
    border: 2px solid #999999;
    border-radius: 20px 0 0 20px;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
`;

export const SidebarHeader = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
    padding-bottom: 1rem;
    border-bottom: 2px solid #999999;
`;

export const SidebarTitle = styled.h2`
    font-size: 1.5rem;
    font-weight: 700;
    color: #999999;
    margin: 0;
    letter-spacing: -0.025em;
`;

export const AddButton = styled.button`
    background: #1a1a1a;
    color: #ffffff;
    border: none;
    width: 100%;
    padding: 0.75rem 1rem;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 600;
    font-size: 0.9rem;
    letter-spacing: -0.01em;
    transition: all 0.2s ease;

    &:hover {
        background: #000000;
        transform: translateY(-1px);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }

    &:active {
        transform: translateY(0);
    }
`;

export const BuildingsList = styled.div`
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 0.75rem;
`;

export const BuildingCard = styled.div<{
    $isDragging?: boolean;
    $type?: string;
}>`
    background: #ffffff;
    border: 2px solid ${props => {
        if (props.$isDragging) return '#000000';
        switch(props.$type) {
            case 'gazebo': return '#fbbf24';
            case 'cottage': return '#22c55e';
            case 'pool': return '#3b82f6';
            default: return '#e5e5e5';
        }
    }};
    border-radius: 10px;
    padding: 0.875rem;
    cursor: move;
    transition: all 0.2s ease;
    box-shadow: ${props => props.$isDragging
        ? '0 8px 25px rgba(0, 0, 0, 0.15)'
        : '0 1px 3px rgba(0, 0, 0, 0.05)'
    };
    display: flex;
    flex-direction: column;
    min-height: 180px;

    &:hover {
        border-color: ${props => {
            if (props.$isDragging) return '#000000';
            switch(props.$type) {
                case 'gazebo': return '#f59e0b';
                case 'cottage': return '#16a34a';
                case 'pool': return '#2563eb';
                default: return '#000000';
            }
        }};
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        transform: translateY(-2px);
    }
`;

export const BuildingHeader = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 0.5rem;
    gap: 0.5rem;
`;

export const BuildingName = styled.h4<{ $type: string }>`
    margin: 0;
    flex: 1;
    font-weight: 600;
    font-size: 0.95rem;
    letter-spacing: -0.01em;
    line-height: 1.3;
    color: ${props => {
        switch(props.$type) {
            case 'gazebo': return '#fbbf24';
            case 'cottage': return '#22c55e';
            case 'pool': return '#3b82f6';
            default: return '#e5e5e5';
        }
    }};
`;

export const BuildingType = styled.span<{ $type: string }>`
    background: ${props => {
        switch(props.$type) {
            case 'gazebo': return '#fbbf24';
            case 'cottage': return '#22c55e';
            case 'pool': return '#3b82f6';
            default: return '#9ca3af';
        }
    }};
    color: #ffffff;
    padding: 0.25rem 0.5rem;
    border-radius: 4px;
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.02em;
    text-transform: uppercase;
    white-space: nowrap;
`;

export const BuildingDetails = styled.div`
    color: #666666;
    font-size: 0.8rem;
    line-height: 1.4;
    flex: 1;
    margin-bottom: 0.5rem;
`;

export const DetailsContainer = styled.div`
    display: flex;
    flex-direction: column;
`;

export const CapacityText = styled.p`
    margin: 0.2rem 0;
    font-weight: 400;
`;

export const PositionText = styled.p`
    margin: 0.2rem 0;
    font-weight: 400;
`;

export const AvailabilityText = styled.p<{ $isAvailable: boolean }>`
    margin: 0.2rem 0;
    font-weight: 500;
    color: ${props => props.$isAvailable ? '#22c55e' : '#ef4444'};
`;

export const Price = styled.div<{ $type: string }>`
    color: ${props => {
        switch(props.$type) {
            case 'gazebo': return '#92400e';
            case 'cottage': return '#166534';
            case 'pool': return '#1e40af';
            default: return '#1a1a1a';
        }
    }};
    font-weight: 600;
    font-size: 0.85rem;
    margin: 0.25rem 0 0.5rem;
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
`;

export const StatusBadge = styled.span<{ $available: boolean; $type?: string }>`
    display: inline-block;
    padding: 0.2rem 0.6rem;
    border-radius: 12px;
    font-size: 0.7rem;
    font-weight: 600;
    background: ${props => props.$available 
        ? (props.$type === 'pool' ? '#f0f9ff' : 
           props.$type === 'cottage' ? '#f0fdf4' : 
           props.$type === 'gazebo' ? '#fefce8' : 
           '#f0f0f0')
        : '#1a1a1a'};
    color: ${props => props.$available 
        ? (props.$type === 'pool' ? '#1e40af' : 
           props.$type === 'cottage' ? '#166534' : 
           props.$type === 'gazebo' ? '#92400e' : 
           '#666666')
        : '#ffffff'};
    border: 1px solid ${props => props.$available 
        ? (props.$type === 'pool' ? '#3b82f6' : 
           props.$type === 'cottage' ? '#22c55e' : 
           props.$type === 'gazebo' ? '#fbbf24' : 
           '#e5e5e5')
        : '#1a1a1a'};
`;

export const BuildingActions = styled.div`
    display: flex;
    gap: 0.375rem;
    margin-top: auto;
`;

export const ActionButton = styled.button<{ 
    $variant?: 'edit' | 'delete';
    $type?: string;
}>`
    font-weight: 600;
    padding: 0.375rem 0.75rem;
    border: 1.5px solid ${props => {
        if (props.$variant === 'delete') return '#dc2626';
        switch(props.$type) {
            case 'gazebo': return '#fbbf24';
            case 'cottage': return '#22c55e';
            case 'pool': return '#3b82f6';
            default: return '#d4d4d4';
        }
    }};
    background: ${props => {
        if (props.$variant === 'delete') return '#dc2626';
        switch(props.$type) {
            case 'gazebo': return '#fefce8';
            case 'cottage': return '#f0fdf4';
            case 'pool': return '#f0f9ff';
            default: return '#ffffff';
        }
    }};
    color: ${props => {
        if (props.$variant === 'delete') return '#ffffff';
        switch(props.$type) {
            case 'gazebo': return '#92400e';
            case 'cottage': return '#166534';
            case 'pool': return '#1e40af';
            default: return '#666666';
        }
    }};
    border-radius: 5px;
    cursor: pointer;
    font-size: 0.75rem;
    letter-spacing: -0.01em;
    transition: all 0.2s ease;
    flex: 1;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;

    &:hover {
        background: ${props => {
            if (props.$variant === 'delete') return '#b91c1c';
            switch(props.$type) {
                case 'gazebo': return '#fbbf24';
                case 'cottage': return '#22c55e';
                case 'pool': return '#3b82f6';
                default: return '#1a1a1a';
            }
        }};
        color: ${props => {
            if (props.$variant === 'delete') return '#ffffff';
            switch(props.$type) {
                case 'gazebo': return '#ffffff';
                case 'cottage': return '#ffffff';
                case 'pool': return '#ffffff';
                default: return '#ffffff';
            }
        }};
        border-color: ${props => {
            if (props.$variant === 'delete') return '#b91c1c';
            switch(props.$type) {
                case 'gazebo': return '#f59e0b';
                case 'cottage': return '#16a34a';
                case 'pool': return '#2563eb';
                default: return '#1a1a1a';
            }
        }};
        transform: translateY(-1px);
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
    }

    &:active {
        transform: translateY(0);
    }
`;

export const Modal = styled.div<{ $show: boolean }>`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.6);
    display: ${props => props.$show ? 'flex' : 'none'};
    align-items: flex-start;
    justify-content: center;
    z-index: 1000;
    backdrop-filter: blur(4px);
    overflow-y: auto;
    padding: 50px 0;
`;

export const ModalContent = styled.div`
    background: #ffffff;
    padding: 2rem;
    border-radius: 16px;
    width: 500px;
    max-width: 90vw;
    border: 2px solid #1a1a1a;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
    margin: auto;
    max-height: calc(100vh - 200px);
    overflow-y: auto;

    animation: modalAppear 0.3s ease-out;

    @keyframes modalAppear {
        from {
            opacity: 0;
            transform: translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;

export const EmptyListMessage = styled.div`
    display: flex;
    justify-content: center;
    color: #666;
`;
