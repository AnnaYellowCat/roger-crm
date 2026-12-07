import { BuildingType } from "@/pages/sources/common";
import styled from "styled-components";

export const RentalItemContainer = styled.div<{
    $left: number;
    $top: number;
    $type: BuildingType;
    $available: boolean;
}>`
    position: absolute;
    left: ${props => props.$left}px;
    top: ${props => props.$top}px;
    width: 50px;
    height: 50px;
    cursor: pointer;
    transition: all 0.3s ease;
    z-index: 10;
    cursor: ${props => props.$available ? 'pointer' : 'not-allowed'};

    &::before {
        content: '${props => {
            switch(props.$type) {
                case 'gazebo': return '🏕️';
                case 'cottage': return '🏠';
                case 'pool': return '🏊';
                default: return '📍';
            }
        }}';
        font-size: 32px;
        filter: ${props => props.$available
            ? 'drop-shadow(0 4px 8px rgba(0, 150, 0, 0.3))'
            : 'grayscale(0.8) drop-shadow(0 4px 8px rgba(150, 0, 0, 0.3))'
        };
        transition: all 0.3s ease;
    }

    &:hover {
        transform: scale(1.2) translateY(-5px);
    }
`;

export const UnavailableText = styled.div`
    color: #ff6b6b;
    font-size: 0.8rem;
    font-weight: 600;
    margin-top: 0.5rem;
    padding: 0.25rem 0.5rem;
    background-color: #fff5f5;
    border-radius: 4px;
    border: 1px solid #ffcccc;
`;

export const Tooltip = styled.div<{ $show: boolean }>`
    position: absolute;
    left: 50%;
    top: 100%;
    transform: translateX(-50%) translateY(10px);
    background: rgba(0, 0, 0, 0.9);
    color: white;
    padding: 1rem;
    border-radius: 12px;
    font-size: 0.9rem;
    min-width: 200px;
    z-index: 100;
    pointer-events: none;
    opacity: ${props => props.$show ? 1 : 0};
    transition: all 0.3s ease;

    &::before {
        content: '';
        position: absolute;
        bottom: 100%;
        left: 50%;
        transform: translateX(-50%);
        border-left: 6px solid transparent;
        border-right: 6px solid transparent;
        border-bottom: 6px solid rgba(0, 0, 0, 0.9);
    }

    ${props => !props.$show && `
        &::before {
            display: none;
        }
    `}
`;

export const TooltipContent = styled.div`
    text-align: center;
`;

export const TooltipTitle = styled.div`
    font-weight: bold;
    margin-bottom: 0.5rem;
`;

export const TooltipText = styled.div`
    margin-bottom: 0.25rem;
`;

export const TooltipHint = styled.div`
    font-size: 0.8rem;
    color: #888;
    margin-top: 0.5rem;
`;
