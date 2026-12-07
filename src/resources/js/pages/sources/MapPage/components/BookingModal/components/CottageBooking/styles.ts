import styled from 'styled-components';

const PRIMARY_COLOR = '#10b981';
const PRIMARY_LIGHT = '#34d399';
const PRIMARY_DARK = '#059669';
const PRIMARY_EXTRA_LIGHT = '#d1fae5';
const PRIMARY_ULTRA_LIGHT = '#ecfdf5';
const PRIMARY_EXTRA_DARK = '#047857';

export const Form = styled.form`
    display: flex;
    flex-direction: column;
    gap: 20px;
`;

export const FormSection = styled.div`
    background: #ffffff;
    padding: 20px;
    border-radius: 10px;
    border: 1px solid ${PRIMARY_LIGHT};
    box-shadow: 0 2px 4px rgba(16, 185, 129, 0.05);
`;

export const SectionTitle = styled.h3`
    margin: 0 0 16px 0;
    color: ${PRIMARY_EXTRA_DARK};
    font-size: 18px;
    font-weight: 600;
    border-bottom: 2px solid ${PRIMARY_COLOR};
    padding-bottom: 8px;
`;

export const DateRangeContainer = styled.div`
    display: flex;
    align-items: flex-start;
    gap: 20px;
    
    @media (max-width: 768px) {
        flex-direction: column;
        gap: 30px;
    }
`;

export const DateSection = styled.div`
    flex: 1;
`;

export const DateLabel = styled.div`
    font-weight: 600;
    color: ${PRIMARY_EXTRA_DARK};
    margin-bottom: 12px;
    font-size: 16px;
`;

export const DateDivider = styled.div`
    font-size: 24px;
    color: ${PRIMARY_COLOR};
    font-weight: bold;
    margin-top: 60px;
    
    @media (max-width: 768px) {
        margin: 10px 0;
        transform: rotate(90deg);
    }
`;

export const StyledDatePicker = styled.div`
    .react-datepicker {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
        border: 1px solid ${PRIMARY_LIGHT};
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(16, 185, 129, 0.1);
        margin-bottom: 16px;
    }
    
    .react-datepicker__header {
        background-color: ${PRIMARY_COLOR};
        border-bottom: 1px solid ${PRIMARY_DARK};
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
        color: ${PRIMARY_EXTRA_DARK};
        
        &:hover {
            background-color: ${PRIMARY_EXTRA_LIGHT};
            border-radius: 4px;
        }
    }
    
    .react-datepicker__day--selected,
    .react-datepicker__day--in-selecting-range,
    .react-datepicker__day--in-range {
        background-color: ${PRIMARY_COLOR};
        color: white;
        border-radius: 4px;
        
        &:hover {
            background-color: ${PRIMARY_DARK};
        }
    }
    
    .react-datepicker__day--keyboard-selected {
        background-color: ${PRIMARY_EXTRA_LIGHT};
        color: ${PRIMARY_EXTRA_DARK};
    }
    
    .react-datepicker__day--today {
        font-weight: bold;
        color: ${PRIMARY_EXTRA_DARK};
        background-color: ${PRIMARY_EXTRA_LIGHT};
    }
    
    .react-datepicker__navigation {
        top: 16px;
        
        &:hover *::before {
            border-color: #ffffff;
        }
    }
    
    .react-datepicker__navigation-icon::before {
        border-color: white;
    }
    
    .react-datepicker__month-text.react-datepicker__month--selected,
    .react-datepicker__month-text.react-datepicker__month--in-selecting-range,
    .react-datepicker__month-text.react-datepicker__month--in-range {
        background-color: ${PRIMARY_COLOR};
        color: white;
        border-radius: 4px;
    }

    .react-datepicker__day--occupied {
        background-color: #ef4444 !important;
        color: white !important;
        border-radius: 50% !important;
    }

    .react-datepicker__day--occupied:hover {
        background-color: #dc2626 !important;
    }

    .react-datepicker__day--partially-occupied {
        background-color: #fbbf24 !important;
        color: #92400e !important;
        border-radius: 50% !important;
    }

    .react-datepicker__day--partially-occupied:hover {
        background-color: #f59e0b !important;
    }

    .react-datepicker__day--keyboard-selected.react-datepicker__day--occupied,
    .react-datepicker__day--keyboard-selected.react-datepicker__day--partially-occupied {
        background-color: inherit !important;
    }
`;

export const TimeSelection = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;
    margin-top: 16px;
`;

export const TimeLabel = styled.label`
    font-weight: 500;
    color: ${PRIMARY_EXTRA_DARK};
    font-size: 14px;
    min-width: 80px;
`;

export const TimeSelectElement = styled.select<{ error?: boolean }>`
    padding: 10px 12px;
    border: 2px solid ${props => props.error ? '#ef4444' : PRIMARY_LIGHT};
    border-radius: 6px;
    font-size: 16px;
    background-color: white;
    color: ${PRIMARY_EXTRA_DARK};
    cursor: pointer;
    transition: all 0.2s;
    flex: 1;
    
    &:focus {
        outline: none;
        border-color: ${props => props.error ? '#ef4444' : PRIMARY_COLOR};
        box-shadow: 0 0 0 3px ${props => props.error ? 'rgba(239, 68, 68, 0.2)' : 'rgba(16, 185, 129, 0.2)'};
    }
    
    &:disabled {
        background-color: ${PRIMARY_ULTRA_LIGHT};
        cursor: not-allowed;
        opacity: 0.6;
    }
    
    option {
        padding: 8px;
        color: ${PRIMARY_EXTRA_DARK};
    }
    
    option:disabled {
        color: ${PRIMARY_LIGHT};
    }
`;

export const ValidationError = styled.div`
    color: #ef4444;
    font-size: 14px;
    margin-top: 16px;
    padding: 12px;
    background-color: #fef2f2;
    border: 1px solid #fecaca;
    border-radius: 6px;
    font-weight: 500;
`;

export const DurationSummary = styled.div`
    margin-top: 16px;
    padding: 16px;
    background-color: ${PRIMARY_ULTRA_LIGHT};
    border-radius: 8px;
    border: 1px solid ${PRIMARY_LIGHT};
`;

export const DurationItem = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
`;

export const DurationLabel = styled.span`
    font-weight: 500;
    color: ${PRIMARY_EXTRA_DARK};
`;

export const DurationValue = styled.span`
    font-weight: 600;
    color: ${PRIMARY_EXTRA_DARK};
    font-size: 16px;
`;

export const BuildingInfo = styled.div`
    background: ${PRIMARY_ULTRA_LIGHT};
    padding: 20px;
    border-radius: 8px;
    border: 1px solid ${PRIMARY_LIGHT};
`;

export const InfoRow = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 0;
    color: ${PRIMARY_EXTRA_DARK};
    border-bottom: 1px solid ${PRIMARY_LIGHT};
    
    &:last-child {
        border-bottom: none;
    }
`;

export const InfoLabel = styled.span`
    font-weight: 500;
    color: ${PRIMARY_EXTRA_DARK};
`;

export const InfoValue = styled.span`
    font-weight: 600;
    color: ${PRIMARY_EXTRA_DARK};
`;

export const CapacityBadge = styled.span`
    display: inline-block;
    padding: 6px 12px;
    background: linear-gradient(135deg, ${PRIMARY_COLOR} 0%, ${PRIMARY_DARK} 100%);
    color: white;
    border-radius: 20px;
    font-weight: 600;
    font-size: 14px;
`;

export const InfoNote = styled.div`
    margin-top: 16px;
    padding: 12px;
    background-color: white;
    border: 1px dashed ${PRIMARY_COLOR};
    border-radius: 6px;
    color: ${PRIMARY_EXTRA_DARK};
    font-size: 14px;
    font-style: italic;
    display: flex;
    align-items: center;
    gap: 8px;
`;

export const CostCalculation = styled.div`
    background: ${PRIMARY_ULTRA_LIGHT};
    padding: 20px;
    border-radius: 8px;
    border: 1px solid ${PRIMARY_LIGHT};
`;

export const BalanceInfo = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px;
    background: ${PRIMARY_ULTRA_LIGHT};
    border-radius: 8px;
    border: 1px solid ${PRIMARY_LIGHT};
    margin-bottom: 16px;
`;

export const BalanceLabel = styled.span`
    font-weight: 600;
    color: ${PRIMARY_EXTRA_DARK};
    font-size: 16px;
`;

export const BalanceAmount = styled.span<{ loading: boolean }>`
    font-weight: 700;
    font-size: 20px;
    color: ${PRIMARY_EXTRA_DARK};
    ${props => props.loading && `
        color: ${PRIMARY_LIGHT};
        font-weight: 500;
        opacity: 0.7;
    `}
`;

export const AutoPaySection = styled.div`
    padding: 16px;
    background-color: ${PRIMARY_ULTRA_LIGHT};
    border-radius: 8px;
    border: 1px solid ${PRIMARY_LIGHT};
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
    accent-color: ${PRIMARY_COLOR};
    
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
    color: ${PRIMARY_EXTRA_DARK};
    font-size: 16px;
`;

export const AutoPayDescription = styled.span`
    color: ${PRIMARY_EXTRA_DARK};
    font-size: 14px;
    line-height: 1.4;
    opacity: 0.8;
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
    color: ${PRIMARY_EXTRA_DARK};
    border: 2px solid ${PRIMARY_LIGHT};
    
    &:hover:not(:disabled) {
        background: ${PRIMARY_ULTRA_LIGHT};
        border-color: ${PRIMARY_COLOR};
        color: ${PRIMARY_EXTRA_DARK};
    }
    
    &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
    }
`;

export const CalculationRow = styled.div<{ $highlight?: boolean }>`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: ${props => props.$highlight ? '16px 0' : '10px 0'};
    color: ${PRIMARY_EXTRA_DARK};
    border-bottom: ${props => props.$highlight ? '2px solid' : '1px solid'};
    border-color: ${props => props.$highlight ? PRIMARY_COLOR : PRIMARY_LIGHT};
    
    &:last-child {
        border-bottom: none;
    }
`;

export const TotalRow = styled(CalculationRow)`
    padding-top: 16px;
    margin-top: 8px;
    border-top: 2px solid ${PRIMARY_COLOR};
`;

export const CalculationLabel = styled.span<{ $highlight?: boolean }>`
    font-weight: ${props => props.$highlight ? '700' : '500'};
    color: ${PRIMARY_EXTRA_DARK};
`;

export const CalculationValue = styled.span<{ $highlight?: boolean }>`
    font-weight: ${props => props.$highlight ? '700' : '500'};
    color: ${PRIMARY_EXTRA_DARK};
    text-align: right;
    max-width: 60%;
`;

export const SubmitButton = styled(Button)<{ $warning?: boolean }>`
    background: ${props => props.$warning
        ? 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)'
        : `linear-gradient(135deg, ${PRIMARY_COLOR} 0%, ${PRIMARY_DARK} 100%)`
    };
    color: white;

    &:hover:not(:disabled) {
        background: ${props => props.$warning
            ? 'linear-gradient(135deg, #d97706 0%, #b45309 100%)'
            : `linear-gradient(135deg, ${PRIMARY_DARK} 0%, ${PRIMARY_EXTRA_DARK} 100%)`
        };
        box-shadow: ${props => props.$warning
            ? '0 4px 12px rgba(245, 158, 11, 0.3)'
            : `0 4px 12px rgba(16, 185, 129, 0.3)`
        };
        transform: translateY(-2px);
    }

    &:disabled {
        background: ${PRIMARY_LIGHT};
        color: ${PRIMARY_EXTRA_DARK};
        cursor: not-allowed;
        opacity: 0.7;
    }
`;

export const OccupiedPeriodsList = styled.div`
    margin-top: 16px;
    padding: 16px;
    background-color: ${PRIMARY_ULTRA_LIGHT};
    border-radius: 6px;
    border: 1px solid ${PRIMARY_LIGHT};
`;

export const OccupiedPeriodItem = styled.div`
    padding: 12px;
    background-color: white;
    border-radius: 4px;
    margin-bottom: 8px;
    border-left: 4px solid ${PRIMARY_COLOR};
    display: flex;
    justify-content: space-between;
    align-items: center;

    &:last-child {
        margin-bottom: 0;
    }
`;

export const OccupiedPeriodTime = styled.div`
    font-weight: 600;
    color: ${PRIMARY_EXTRA_DARK};
    font-size: 15px;
`;

export const OccupiedPeriodSeats = styled.div`
    color: ${PRIMARY_EXTRA_DARK};
    font-size: 14px;
    opacity: 0.8;
`;

export const LoadingMessage = styled.div`
    text-align: center;
    padding: 40px 20px;
    color: ${PRIMARY_EXTRA_DARK};
    font-size: 16px;
    background-color: ${PRIMARY_ULTRA_LIGHT};
    border-radius: 6px;
    border: 1px dashed ${PRIMARY_LIGHT};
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
        background-color: #ef4444;
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;

        &:hover {
            background-color: #dc2626;
        }
    }
`;

export const DisabledOverlay = styled.div`
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(255, 255, 255, 0.5);
    border-radius: 6px;
    z-index: 2;
    cursor: not-allowed;
`;

export const CottageCard = styled.div<{ isBooked: boolean; isSelected: boolean; disabled: boolean }>`
    background: ${props => {
        if (props.isBooked) return PRIMARY_ULTRA_LIGHT;
        if (props.isSelected) return PRIMARY_EXTRA_LIGHT;
        return '#ffffff';
    }};
    border: 3px solid ${props => {
        if (props.isBooked) return PRIMARY_LIGHT;
        if (props.isSelected) return PRIMARY_COLOR;
        return PRIMARY_COLOR;
    }};
    border-radius: 12px;
    ${props => props.isBooked && 'cursor: not-allowed;'}
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;
    margin-bottom: 16px;
    box-shadow: 0 4px 6px rgba(16, 185, 129, 0.1);

    &:hover {
        box-shadow: ${props => !props.isBooked ? '0 8px 25px rgba(16, 185, 129, 0.3)' : '0 4px 6px rgba(0, 0, 0, 0.1)'};
        border-color: ${props => !props.isBooked ? PRIMARY_DARK : props.isSelected ? PRIMARY_COLOR : PRIMARY_LIGHT};
    }

    ${props => props.disabled && "pointer-events: none;"}
`;

export const CottageContent = styled.div`
    padding: 24px;
    position: relative;
`;

export const CottageName = styled.h3`
    color: ${PRIMARY_EXTRA_DARK};
    font-size: 24px;
    font-weight: 700;
    margin: 0 0 8px 0;
`;

export const CottageDescription = styled.p`
    color: ${PRIMARY_DARK};
    font-size: 16px;
    margin: 0 0 20px 0;
    line-height: 1.5;
`;

export const CottagePrice = styled.div`
    color: ${PRIMARY_EXTRA_DARK};
    font-size: 28px;
    font-weight: 700;
    margin-top: 20px;
    padding-top: 20px;
    border-top: 2px solid ${PRIMARY_LIGHT};
    text-align: center;
`;

export const CottageCapacity = styled.div`
    color: ${PRIMARY_DARK};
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

export const CottageInfo = styled.div`
    display: flex;
    flex-direction: column;
    gap: 16px;
`;

export const WarningMessage = styled.div`
    padding: 16px;
    background-color: ${PRIMARY_ULTRA_LIGHT};
    border: 2px solid ${PRIMARY_COLOR};
    border-radius: 8px;
    color: ${PRIMARY_EXTRA_DARK};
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
    background-color: ${PRIMARY_COLOR};
    opacity: 0.2;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    
    &::before {
        content: "🏠";
        font-size: 24px;
    }
`;

export const CapacityIcon = styled.div`
    width: 24px;
    height: 24px;
    background-color: ${PRIMARY_COLOR};
    mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z'/%3E%3C/svg%3E") center/contain no-repeat;
`;

export const TimeIcon = styled.div`
    width: 24px;
    height: 24px;
    background-color: ${PRIMARY_COLOR};
    mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z'/%3E%3C/svg%3E") center/contain no-repeat;
`;

export const PriceIcon = styled.div`
    width: 24px;
    height: 24px;
    background-color: ${PRIMARY_COLOR};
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
    color: ${PRIMARY_EXTRA_DARK};
    font-size: 15px;
    font-weight: 500;
    
    & > div {
        flex-shrink: 0;
    }
`;
