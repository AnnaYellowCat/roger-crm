import styled from "styled-components";

export const Form = styled.form`
    display: flex;
    flex-direction: column;
    gap: 20px;
`;

export const FormSection = styled.div`
    background: #ffffff;
    padding: 20px;
    border-radius: 10px;
    border: 1px solid #fde68a;
    box-shadow: 0 2px 4px rgba(251, 191, 36, 0.1);
`;

export const SectionTitle = styled.h3`
    margin: 0 0 16px 0;
    color: #92400e;
    font-size: 18px;
    font-weight: 600;
    border-bottom: 2px solid #fbbf24;
    padding-bottom: 8px;
`;

export const StyledDatePicker = styled.div`
    .react-datepicker {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
        border: 1px solid #fde68a;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(251, 191, 36, 0.1);
    }
    
    .react-datepicker__header {
        background-color: #fbbf24;
        border-bottom: 1px solid #f59e0b;
        border-top-left-radius: 8px;
        border-top-right-radius: 8px;
        color: #92400e;
    }
    
    .react-datepicker__current-month {
        color: #92400e;
        font-weight: 600;
    }
    
    .react-datepicker__day-name {
        color: #92400e;
    }
    
    .react-datepicker__day {
        color: #78350f;
        
        &:hover {
            background-color: #fef3c7;
            border-radius: 4px;
        }
    }
    
    .react-datepicker__day--selected {
        background-color: #fbbf24;
        color: #92400e;
        border-radius: 4px;
        
        &:hover {
            background-color: #f59e0b;
            color: #92400e;
        }
    }
    
    .react-datepicker__day--keyboard-selected {
        background-color: #fef3c7;
        color: #92400e;
    }
    
    .react-datepicker__day--today {
        font-weight: bold;
        color: #92400e;
    }
    
    .react-datepicker__navigation {
        top: 16px;
        
        &:hover *::before {
            border-color: #d97706;
        }
    }
`;

export const TimeSelection = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 8px;
`;

export const TimeSelect = styled.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
    flex: 1;
`;

export const TimeLabel = styled.label`
    font-weight: 500;
    color: #92400e;
    font-size: 14px;
`;

export const TimeSelectElement = styled.select<{ error?: boolean }>`
    padding: 10px 12px;
    border: 2px solid ${props => props.error ? '#f87171' : '#fde68a'};
    border-radius: 6px;
    font-size: 16px;
    background-color: white;
    color: #92400e;
    cursor: pointer;
    transition: all 0.2s;
    
    &:focus {
        outline: none;
        border-color: ${props => props.error ? '#f87171' : '#fbbf24'};
        box-shadow: 0 0 0 3px ${props => props.error ? 'rgba(248, 113, 113, 0.2)' : 'rgba(251, 191, 36, 0.2)'};
    }
    
    &:disabled {
        background-color: #fffbeb;
        cursor: not-allowed;
        opacity: 0.6;
    }
    
    option {
        padding: 8px;
        color: #92400e;
    }
    
    option:disabled {
        color: #fde68a;
    }
`;

export const TimeDivider = styled.span`
    font-size: 18px;
    color: #d97706;
    font-weight: 600;
    margin-top: 20px;
`;

export const TimeErrorMessage = styled.div`
    color: #dc2626;
    font-size: 14px;
    margin-top: 8px;
    padding: 8px 12px;
    background-color: #fef2f2;
    border: 1px solid #fecaca;
    border-radius: 4px;
`;

export const DurationInfo = styled.div`
    margin-top: 12px;
    color: #92400e;
    font-size: 14px;
    display: flex;
    align-items: center;
    gap: 8px;
`;

export const DurationValue = styled.span`
    font-weight: 600;
    color: #78350f;
    font-size: 16px;
`;

export const SeatsInfo = styled.div`
    color: #92400e;
    font-size: 14px;
    margin-bottom: 16px;
`;

export const SeatsGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: 12px;
    max-height: 300px;
    overflow-y: auto;
    padding: 10px 5px;
    
    &::-webkit-scrollbar {
        width: 6px;
    }
    
    &::-webkit-scrollbar-track {
        background: #fef3c7;
        border-radius: 3px;
    }
    
    &::-webkit-scrollbar-thumb {
        background: #fbbf24;
        border-radius: 3px;
        
        &:hover {
            background: #f59e0b;
        }
    }
`;

export const SeatCard = styled.div<{ isBooked: boolean; isSelected: boolean; disabled: boolean }>`
    background: ${props => {
        if (props.isBooked) return '#fffbeb';
        if (props.isSelected) return '#fef3c7';
        return '#ffffff';
    }};
    border: 2px solid ${props => {
        if (props.isBooked) return '#fde68a';
        if (props.isSelected) return '#fbbf24';
        return '#fde68a';
    }};
    border-radius: 8px;
    cursor: ${props => props.isBooked ? 'not-allowed' : 'pointer'};
    transition: all 0.2s ease;
    position: relative;
    overflow: hidden;
    
    &:hover {
        box-shadow: ${props => !props.isBooked ? '0 4px 12px rgba(251, 191, 36, 0.1)' : 'none'};
        border-color: ${props => !props.isBooked ? '#fbbf24' : props.isSelected ? '#fbbf24' : '#fde68a'};
    }

    ${props => props.disabled && "pointer-events: none;"}
`;

export const SeatContent = styled.div`
    padding: 16px;
    position: relative;
`;

export const SeatName = styled.div`
    font-weight: 600;
    color: #92400e;
    margin-bottom: 4px;
    font-size: 16px;
`;

export const SeatPrice = styled.div`
    color: #b45309;
    font-size: 14px;
    font-weight: 500;
`;

export const EmptyMessage = styled.div`
    text-align: center;
    padding: 40px 20px;
    color: #d97706;
    font-style: italic;
    background-color: #fffbeb;
    border-radius: 6px;
    border: 1px dashed #fde68a;
`;

export const Summary = styled.div`
    padding: 20px;
    border-radius: 8px;
    border: 1px solid #fde68a;
    background: #fffbeb;
`;

export const SummaryRow = styled.div`
    display: flex;
    justify-content: space-between;
    padding: 10px 0;
    color: #92400e;
    border-bottom: 1px solid #fde68a;
    
    &:last-child {
        border-bottom: none;
    }
`;

export const SummaryLabel = styled.span`
    font-weight: 500;
`;

export const SummaryValue = styled.span`
    color: #78350f;
`;

export const TotalRow = styled(SummaryRow)`
    padding-top: 16px;
    margin-top: 8px;
    border-top: 2px solid #fbbf24;
`;

export const TotalLabel = styled(SummaryLabel)`
    font-weight: 700;
    font-size: 18px;
    color: #92400e;
`;

export const TotalValue = styled(SummaryValue)`
    font-weight: 700;
    font-size: 24px;
    color: #d97706;
`;

export const ButtonGroup = styled.div`
    display: flex;
    gap: 12px;
    justify-content: flex-end;
    margin-top: 8px;
`;

export const Button = styled.button`
    padding: 14px 28px;
    border-radius: 8px;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
    border: none;
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 140px;
`;

export const CancelButton = styled(Button)`
    background: #ffffff;
    color: #92400e;
    border: 2px solid #fde68a;
    
    &:hover:not(:disabled) {
        background: #fffbeb;
        border-color: #fbbf24;
    }
    
    &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
    }
`;

export const BalanceInfo = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px;
    border-radius: 8px;
    border: 1px solid #fde68a;
    margin-bottom: 16px;
    background: #fffbeb;
`;

export const BalanceLabel = styled.span`
    font-weight: 600;
    color: #92400e;
    font-size: 16px;
`;

export const BalanceAmount = styled.span<{ loading: boolean }>`
    font-weight: 700;
    font-size: 20px;
    color: #d97706;
    ${props => props.loading && `
        color: #d97706;
        font-weight: 500;
        opacity: 0.7;
    `}
`;

export const AutoPaySection = styled.div`
    padding: 16px;
    background-color: #fffbeb;
    border-radius: 8px;
    border: 1px solid #fde68a;
`;

export const AutoPayLabel = styled.label`
    display: flex;
    align-items: flex-start;
    gap: 12px;
    cursor: pointer;
    margin-bottom: 8px;
`;

export const AutoPayCheckbox = styled.input`
    width: 20px;
    height: 20px;
    margin-top: 3px;
    cursor: pointer;
    accent-color: #fbbf24;
    
    &:disabled {
        cursor: not-allowed;
        opacity: 0.6;
    }
`;

export const AutoPayText = styled.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`;

export const AutoPayTitle = styled.span`
    font-weight: 600;
    color: #92400e;
    font-size: 16px;
`;

export const AutoPayDescription = styled.span`
    color: #b45309;
    font-size: 14px;
    line-height: 1.4;
`;

export const BalanceWarning = styled.div`
    margin-top: 12px;
    padding: 12px;
    background-color: #fef3c7;
    border: 1px solid #fde68a;
    border-radius: 6px;
    color: #92400e;
    font-size: 14px;
    font-weight: 500;
`;

export const BalanceErrorDetail = styled.div`
    margin-top: 8px;
    padding: 8px;
    background-color: #fee2e2;
    border: 1px solid #fecaca;
    border-radius: 4px;
    color: #dc2626;
    font-size: 13px;
    font-weight: 400;
`;

export const BalanceSuccess = styled.div`
    margin-top: 12px;
    padding: 12px;
    background-color: #d1fae5;
    border: 1px solid #a7f3d0;
    border-radius: 6px;
    color: #065f46;
    font-size: 14px;
    font-weight: 500;
`;

export const SubmitButton = styled(Button)<{ warning?: boolean }>`
    background: ${props => props.warning 
        ? 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)'
        : 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)'
    };
    color: #92400e;
    
    &:hover:not(:disabled) {
        background: ${props => props.warning 
            ? 'linear-gradient(135deg, #d97706 0%, #b45309 100%)'
            : 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)'
        };
        box-shadow: ${props => props.warning 
            ? '0 4px 12px rgba(214, 158, 46, 0.3)'
            : '0 4px 12px rgba(251, 191, 36, 0.3)'
        };
        color: #78350f;
    }
    
    &:disabled {
        background: #fde68a;
        color: #d97706;
        cursor: not-allowed;
        opacity: 0.7;
    }
`;

export const OccupiedPeriodsList = styled.div`
    margin-top: 16px;
    padding: 16px;
    background-color: #fffbeb;
    border-radius: 6px;
    border: 1px solid #fde68a;
`;

export const OccupiedPeriodItem = styled.div`
    padding: 12px;
    background-color: white;
    border-radius: 4px;
    margin-bottom: 8px;
    border-left: 4px solid #f59e0b;
    display: flex;
    justify-content: space-between;
    align-items: center;
    
    &:last-child {
        margin-bottom: 0;
    }
`;

export const OccupiedPeriodTime = styled.div`
    font-weight: 600;
    color: #92400e;
    font-size: 15px;
`;

export const OccupiedPeriodSeats = styled.div`
    color: #b45309;
    font-size: 14px;
`;

export const SeatOccupiedInfo = styled.div`
    position: absolute;
    top: 4px;
    right: 4px;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 4px;
    z-index: 1;
`;

export const SeatOccupiedMessage = styled.div`
    position: absolute;
    top: 100%;
    right: 0;
    margin-top: 4px;
    padding: 8px;
    background-color: #fef3c7;
    border: 1px solid #fde68a;
    border-radius: 4px;
    color: #92400e;
    font-size: 12px;
    white-space: nowrap;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    z-index: 10;
`;

export const DisabledOverlay = styled.div`
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(255, 251, 235, 0.5);
    border-radius: 6px;
    z-index: 2;
    cursor: not-allowed;
`;

export const LoadingMessage = styled.div`
    text-align: center;
    padding: 40px 20px;
    color: #92400e;
    font-size: 16px;
    background-color: #fffbeb;
    border-radius: 6px;
    border: 1px dashed #fde68a;
`;

export const ErrorMessage = styled.div`
    padding: 20px;
    background-color: #fee2e2;
    border: 1px solid #fecaca;
    border-radius: 6px;
    color: #dc2626;
    margin-bottom: 20px;
    
    button {
        margin-top: 10px;
        padding: 8px 16px;
        background-color: #f87171;
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        
        &:hover {
            background-color: #ef4444;
        }
    }
`;

export const GazeboCard = styled.div<{ isBooked: boolean; isSelected: boolean; disabled: boolean }>`
    background: ${props => {
        if (props.isBooked) return '#fffbeb';
        if (props.isSelected) return '#fcf8ea';
        return '#ffffff';
    }};
    border: 3px solid ${props => {
        if (props.isBooked) return '#fde68a';
        if (props.isSelected) return '#fbbf24';
        return '#fbbf24';
    }};
    border-radius: 12px;
    ${props => props.isBooked && 'cursor: not-allowed;'}
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;
    margin-bottom: 16px;
    box-shadow: 0 4px 6px rgba(251, 191, 36, 0.1);
    
    &:hover {
        box-shadow: ${props => !props.isBooked ? '0 8px 25px rgba(251, 191, 36, 0.3)' : '0 4px 6px rgba(0, 0, 0, 0.1)'};
        border-color: ${props => !props.isBooked ? '#f59e0b' : props.isSelected ? '#fbbf24' : '#fde68a'};
    }

    ${props => props.disabled && "pointer-events: none;"}
`;

export const GazeboContent = styled.div`
    padding: 24px;
    position: relative;
`;

export const GazeboName = styled.h3`
    color: #92400e;
    font-size: 24px;
    font-weight: 700;
    margin: 0 0 8px 0;
`;

export const GazeboDescription = styled.p`
    color: #b45309;
    font-size: 16px;
    margin: 0 0 20px 0;
    line-height: 1.5;
`;

export const GazeboPrice = styled.div`
    color: #92400e;
    font-size: 28px;
    font-weight: 700;
    margin-top: 20px;
    padding-top: 20px;
    border-top: 2px solid #fde68a;
    text-align: center;
`;

export const GazeboCapacity = styled.div`
    color: #b45309;
    font-size: 16px;
    text-align: center;
    margin-top: 8px;
    font-weight: 500;
`;

export const Badge = styled.span`
    position: absolute;
    top: 16px;
    right: 16px;
    padding: 8px 16px;
    border-radius: 20px;
    font-size: 14px;
    font-weight: 700;
    border: 2px solid white;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
    z-index: 5;
`;

export const GazeboInfo = styled.div`
    display: flex;
    flex-direction: column;
`;

export const WarningMessage = styled.div`
    padding: 16px;
    background-color: #fffbeb;
    border: 2px solid #fbbf24;
    border-radius: 8px;
    color: #92400e;
    font-weight: 600;
    font-size: 15px;
    text-align: center;
`;

export const IconContainer = styled.div`
    position: absolute;
    top: 20px;
    right: 20px;
    width: 48px;
    height: 48px;
    background-color: #fbbf24;
    opacity: 0.2;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    
    &::before {
        content: "🏡";
        font-size: 24px;
    }
`;

export const CapacityIcon = styled.div`
    width: 24px;
    height: 24px;
    background-color: #fbbf24;
    mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z'/%3E%3C/svg%3E") center/contain no-repeat;
`;

export const TimeIcon = styled.div`
    width: 24px;
    height: 24px;
    background-color: #fbbf24;
    mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z'/%3E%3C/svg%3E") center/contain no-repeat;
`;

export const PriceIcon = styled.div`
    width: 24px;
    height: 24px;
    background-color: #fbbf24;
    mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z'/%3E%3C/svg%3E") center/contain no-repeat;
`;

export const FeatureList = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin: 20px 0;
`;

export const FeatureItem = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;
    color: #92400e;
    font-size: 15px;
    font-weight: 500;
    
    & > div {
        flex-shrink: 0;
    }
`;
