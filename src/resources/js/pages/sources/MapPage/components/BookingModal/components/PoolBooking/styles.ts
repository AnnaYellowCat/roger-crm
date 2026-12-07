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
    border: 1px solid #e2e8f0;
    box-shadow: 0 2px 4px rgba(66, 153, 225, 0.05);
`;

export const SectionTitle = styled.h3`
    margin: 0 0 16px 0;
    color: #2d3748;
    font-size: 18px;
    font-weight: 600;
    border-bottom: 2px solid #4299e1;
    padding-bottom: 8px;
`;

export const StyledDatePicker = styled.div`
    .react-datepicker {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
        border: 1px solid #e2e8f0;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(66, 153, 225, 0.1);
    }
    
    .react-datepicker__header {
        background-color: #4299e1;
        border-bottom: 1px solid #3182ce;
        border-top-left-radius: 8px;
        border-top-right-radius: 8px;
        color: white;
    }
    
    .react-datepicker__current-month {
        color: white;
        font-weight: 600;
    }
    
    .react-datepicker__day-name {
        color: #ffffff;
    }
    
    .react-datepicker__day {
        color: #2d3748;
        
        &:hover {
            background-color: #ebf8ff;
            border-radius: 4px;
        }
    }
    
    .react-datepicker__day--selected {
        background-color: #4299e1;
        color: white;
        border-radius: 4px;
        
        &:hover {
            background-color: #3182ce;
            color: white;
        }
    }
    
    .react-datepicker__day--keyboard-selected {
        background-color: #bee3f8;
        color: #2d3748;
    }
    
    .react-datepicker__day--today {
        font-weight: bold;
        color: #2d3748;
        background-color: #ebf8ff;
    }
    
    .react-datepicker__navigation {
        top: 16px;
        
        &:hover *::before {
            border-color: #ffffff;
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
    color: #4a5568;
    font-size: 14px;
`;

export const TimeSelectElement = styled.select<{ error?: boolean }>`
    padding: 10px 12px;
    border: 2px solid ${props => props.error ? '#fc8181' : '#e2e8f0'};
    border-radius: 6px;
    font-size: 16px;
    background-color: white;
    color: #2d3748;
    cursor: pointer;
    transition: all 0.2s;
    
    &:focus {
        outline: none;
        border-color: ${props => props.error ? '#fc8181' : '#4299e1'};
        box-shadow: 0 0 0 3px ${props => props.error ? 'rgba(252, 129, 129, 0.2)' : 'rgba(66, 153, 225, 0.2)'};
    }
    
    &:disabled {
        background-color: #f7fafc;
        cursor: not-allowed;
        opacity: 0.6;
    }
    
    option {
        padding: 8px;
        color: #2d3748;
    }
    
    option:disabled {
        color: #cbd5e0;
    }
`;

export const TimeDivider = styled.span`
    font-size: 18px;
    color: #4a5568;
    font-weight: 600;
    margin-top: 20px;
`;

export const TimeErrorMessage = styled.div`
    color: #e53e3e;
    font-size: 14px;
    margin-top: 8px;
    padding: 8px 12px;
    background-color: #fff5f5;
    border: 1px solid #fed7d7;
    border-radius: 4px;
`;

export const DurationInfo = styled.div`
    margin-top: 12px;
    color: #4a5568;
    font-size: 14px;
    display: flex;
    align-items: center;
    gap: 8px;
`;

export const DurationValue = styled.span`
    font-weight: 600;
    color: #2b6cb0;
    font-size: 16px;
`;

export const SeatsInfo = styled.div`
    color: #4a5568;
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
        background: #edf2f7;
        border-radius: 3px;
    }
    
    &::-webkit-scrollbar-thumb {
        background: #4299e1;
        border-radius: 3px;
        
        &:hover {
            background: #3182ce;
        }
    }
`;

export const SeatCard = styled.div<{ isBooked: boolean; isSelected: boolean; disabled: boolean }>`
    background: ${props => {
        if (props.isBooked) return '#f7fafc';
        if (props.isSelected) return '#ebf8ff';
        return '#ffffff';
    }};
    border: 2px solid ${props => {
        if (props.isBooked) return '#e2e8f0';
        if (props.isSelected) return '#4299e1';
        return '#e2e8f0';
    }};
    border-radius: 8px;
    cursor: ${props => props.isBooked ? 'not-allowed' : 'pointer'};
    transition: all 0.2s ease;
    position: relative;
    overflow: hidden;
    
    &:hover {
        transform: ${props => !props.isBooked ? 'translateY(-2px)' : 'none'};
        box-shadow: ${props => !props.isBooked ? '0 4px 12px rgba(66, 153, 225, 0.1)' : 'none'};
        border-color: ${props => !props.isBooked ? '#4299e1' : props.isSelected ? '#4299e1' : '#e2e8f0'};
    }

    ${props => props.disabled && "pointer-events: none;"}
`;

export const SeatContent = styled.div`
    padding: 16px;
    position: relative;
`;

export const SeatName = styled.div`
    font-weight: 600;
    color: #2d3748;
    margin-bottom: 4px;
    font-size: 16px;
`;

export const SeatPrice = styled.div`
    color: #4a5568;
    font-size: 14px;
    font-weight: 500;
`;

export const Badge = styled.span`
    position: absolute;
    top: -8px;
    right: -8px;
    padding: 4px 10px;
    border-radius: 12px;
    font-size: 12px;
    font-weight: 600;
    border: 2px solid white;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

export const BookedBadge = styled(Badge)`
    background: linear-gradient(135deg, #fed7d7 0%, #fc8181 100%);
    color: #c53030;
    border-color: #fff5f5;
`;

export const SelectedBadge = styled(Badge)`
    background: linear-gradient(135deg, #4299e1 0%, #3182ce 100%);
    color: white;
    border-color: #ebf8ff;
`;

export const EmptyMessage = styled.div`
    text-align: center;
    padding: 40px 20px;
    color: #a0aec0;
    font-style: italic;
    background-color: #f7fafc;
    border-radius: 6px;
    border: 1px dashed #e2e8f0;
`;

export const Summary = styled.div`
    padding: 20px;
    border-radius: 8px;
    border: 1px solid #e2e8f0;
    background: #f7fafc;
`;

export const SummaryRow = styled.div`
    display: flex;
    justify-content: space-between;
    padding: 10px 0;
    color: #4a5568;
    border-bottom: 1px solid #e2e8f0;
    
    &:last-child {
        border-bottom: none;
    }
`;

export const SummaryLabel = styled.span`
    font-weight: 500;
`;

export const SummaryValue = styled.span`
    color: #2d3748;
`;

export const TotalRow = styled(SummaryRow)`
    padding-top: 16px;
    margin-top: 8px;
    border-top: 2px solid #4299e1;
`;

export const TotalLabel = styled(SummaryLabel)`
    font-weight: 700;
    font-size: 18px;
    color: #2d3748;
`;

export const TotalValue = styled(SummaryValue)`
    font-weight: 700;
    font-size: 24px;
    color: #2b6cb0;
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
    color: #4a5568;
    border: 2px solid #e2e8f0;
    
    &:hover:not(:disabled) {
        background: #f7fafc;
        border-color: #4299e1;
        color: #2d3748;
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
    border: 1px solid #e2e8f0;
    margin-bottom: 16px;
    background: #f7fafc;
`;

export const BalanceLabel = styled.span`
    font-weight: 600;
    color: #4a5568;
    font-size: 16px;
`;

export const BalanceAmount = styled.span<{ loading: boolean }>`
    font-weight: 700;
    font-size: 20px;
    color: #2b6cb0;
    ${props => props.loading && `
        color: #a0aec0;
        font-weight: 500;
        opacity: 0.7;
    `}
`;

export const AutoPaySection = styled.div`
    padding: 16px;
    background-color: #f7fafc;
    border-radius: 8px;
    border: 1px solid #e2e8f0;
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
    accent-color: #4299e1;
    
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
    color: #2d3748;
    font-size: 16px;
`;

export const AutoPayDescription = styled.span`
    color: #4a5568;
    font-size: 14px;
    line-height: 1.4;
`;

export const BalanceWarning = styled.div`
    margin-top: 12px;
    padding: 12px;
    background-color: #fffaf0;
    border: 1px solid #feebc8;
    border-radius: 6px;
    color: #dd6b20;
    font-size: 14px;
    font-weight: 500;
`;

export const BalanceErrorDetail = styled.div`
    margin-top: 8px;
    padding: 8px;
    background-color: #fff5f5;
    border: 1px solid #fed7d7;
    border-radius: 4px;
    color: #c53030;
    font-size: 13px;
    font-weight: 400;
`;

export const BalanceSuccess = styled.div`
    margin-top: 12px;
    padding: 12px;
    background-color: #f0fff4;
    border: 1px solid #c6f6d5;
    border-radius: 6px;
    color: #38a169;
    font-size: 14px;
    font-weight: 500;
`;

export const SubmitButton = styled(Button)<{ warning?: boolean }>`
    background: ${props => props.warning 
        ? 'linear-gradient(135deg, #ed8936 0%, #dd6b20 100%)'
        : 'linear-gradient(135deg, #4299e1 0%, #3182ce 100%)'
    };
    color: white;
    
    &:hover:not(:disabled) {
        background: ${props => props.warning 
            ? 'linear-gradient(135deg, #dd6b20 0%, #c05621 100%)'
            : 'linear-gradient(135deg, #3182ce 0%, #2b6cb0 100%)'
        };
        box-shadow: ${props => props.warning 
            ? '0 4px 12px rgba(237, 137, 54, 0.3)'
            : '0 4px 12px rgba(66, 153, 225, 0.3)'
        };
        transform: translateY(-2px);
    }
    
    &:disabled {
        background: #cbd5e0;
        cursor: not-allowed;
        opacity: 0.7;
    }
`;

export const OccupiedPeriodsList = styled.div`
    margin-top: 16px;
    padding: 16px;
    background-color: #f7fafc;
    border-radius: 6px;
    border: 1px solid #e2e8f0;
`;

export const OccupiedPeriodItem = styled.div`
    padding: 12px;
    background-color: white;
    border-radius: 4px;
    margin-bottom: 8px;
    border-left: 4px solid #4299e1;
    display: flex;
    justify-content: space-between;
    align-items: center;
    
    &:last-child {
        margin-bottom: 0;
    }
`;

export const OccupiedPeriodTime = styled.div`
    font-weight: 600;
    color: #2d3748;
    font-size: 15px;
`;

export const OccupiedPeriodSeats = styled.div`
    color: #4a5568;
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
    background-color: #fffaf0;
    border: 1px solid #feebc8;
    border-radius: 4px;
    color: #dd6b20;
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
    background-color: rgba(247, 250, 252, 0.5);
    border-radius: 6px;
    z-index: 2;
    cursor: not-allowed;
`;

export const LoadingMessage = styled.div`
    text-align: center;
    padding: 40px 20px;
    color: #4a5568;
    font-size: 16px;
    background-color: #f7fafc;
    border-radius: 6px;
    border: 1px dashed #e2e8f0;
`;

export const ErrorMessage = styled.div`
    padding: 20px;
    background-color: #fff5f5;
    border: 1px solid #fed7d7;
    border-radius: 6px;
    color: #c53030;
    margin-bottom: 20px;
    
    button {
        margin-top: 10px;
        padding: 8px 16px;
        background-color: #fc8181;
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        
        &:hover {
            background-color: #f56565;
        }
    }
`;
