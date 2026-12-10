import React, { useState, useEffect } from 'react';
import { IBookingFormData, IOccupiedPeriod } from '../../types';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import { FormSection, SectionTitle, StyledDatePicker, TimeSelection, TimeSelect, TimeLabel, TimeSelectElement, TimeDivider, TimeErrorMessage, DurationInfo, DurationValue, EmptyMessage, SeatsInfo, SeatsGrid, SeatCard, SeatContent, SeatName, SeatPrice, BookedBadge, SelectedBadge, Summary, SummaryRow, SummaryLabel, SummaryValue, TotalRow, TotalLabel, TotalValue, ButtonGroup, CancelButton, SubmitButton, AutoPayCheckbox, AutoPayDescription, AutoPayLabel, AutoPaySection, AutoPayText, AutoPayTitle, BalanceAmount, BalanceErrorDetail, BalanceInfo, BalanceLabel, BalanceSuccess, BalanceWarning, OccupiedPeriodsList, OccupiedPeriodItem, OccupiedPeriodTime, OccupiedPeriodSeats, SeatOccupiedInfo, DisabledOverlay, LoadingMessage, ErrorMessage } from './styles';
import { IBuilding, IUserBalance } from '@/pages/sources/common';

interface PoolBookingProps {
    building: IBuilding;
    isLoading: boolean;
    onSubmit: (data: IBookingFormData) => void;
    onClose: () => void;
}

export const PoolBooking: React.FC<PoolBookingProps> = ({
    building,
    isLoading,
    onSubmit,
    onClose
}) => {
    const [selectedDate, setSelectedDate] = useState<Date>(new Date());
    const [startHour, setStartHour] = useState<number>(8);
    const [endHour, setEndHour] = useState<number>(9);
    const [selectedSeats, setSelectedSeats] = useState<number[]>([]);
    const [timeError, setTimeError] = useState<string>('');
    const [userBalance, setUserBalance] = useState<IUserBalance>({ balance: 0, formatted: '0.00 ₽', has_sufficient_balance: true });
    const [autoPay, setAutoPay] = useState<boolean>(true);
    const [loadingBalance, setLoadingBalance] = useState<boolean>(false);
    const [balanceError, setBalanceError] = useState<string>('');
    const [occupiedPeriods, setOccupiedPeriods] = useState<IOccupiedPeriod[]>([]);
    const [loadingOccupiedPeriods, setLoadingOccupiedPeriods] = useState<boolean>(false);
    const [occupiedPeriodsError, setOccupiedPeriodsError] = useState<string>('');

    const startTimeSlots = Array.from({ length: 15 }, (_, i) => i + 8);
    const endTimeSlots = Array.from({ length: 15 }, (_, i) => i + 9);

    useEffect(() => {
        fetchUserBalance();
    }, []);

    useEffect(() => {
        if (selectedDate) fetchOccupiedPeriodsForDate();
    }, [selectedDate]);

    useEffect(() => {
        if (startHour >= endHour) setTimeError('Время окончания должно быть позже времени начала');
        else setTimeError('');
        checkBalanceSufficiency();
    }, [startHour, endHour, selectedSeats, autoPay]);

    const fetchUserBalance = async () => {
        try {
            setLoadingBalance(true);
            const response = await fetch('/profile/balance');
            if (response.ok) {
                const data = await response.json();
                setUserBalance({
                    balance: parseFloat(data.balance),
                    formatted: `${parseFloat(data.balance).toFixed(2)} ₽`,
                    has_sufficient_balance: true
                });
            }
        } catch (error) {
            console.error('Ошибка загрузки баланса:', error);
        } finally {
            setLoadingBalance(false);
        }
    };

    const fetchOccupiedPeriodsForDate = async () => {
        try {
            setLoadingOccupiedPeriods(true);
            setOccupiedPeriodsError('');

            const formattedDate = selectedDate.toISOString().split('T')[0];
            const response = await fetch(`/buildings/${building.id}/occupied-pool-periods?date=${formattedDate}`);

            if (response.ok) {
                const data = await response.json();
                if (data.success) {
                    setOccupiedPeriods(data.occupied_periods || []);
                } else {
                    setOccupiedPeriodsError('Не удалось загрузить информацию о занятых периодах');
                };
            } else {
                setOccupiedPeriodsError('Не удалось загрузить информацию о занятых периодах');
            };
        } catch (error) {
            console.error('Ошибка обновления занятых периодов:', error);
        } finally {
            setLoadingOccupiedPeriods(false);
        }
    };

    const isSeatOccupied = (seatId: number): { occupied: boolean; periods: IOccupiedPeriod[] } => {
        const periodsForSeat = occupiedPeriods.filter(period => period.seat_ids.includes(seatId));

        let isOccupied = false;
        const conflictingPeriods: IOccupiedPeriod[] = [];

        const selectedStart = new Date(selectedDate);
        selectedStart.setHours(startHour, 0, 0, 0);

        const selectedEnd = new Date(selectedDate);
        selectedEnd.setHours(endHour, 0, 0, 0);

        periodsForSeat.forEach(period => {
            const periodStart = new Date(period.start);
            const periodEnd = new Date(period.end);

            if (selectedStart < periodEnd && selectedEnd > periodStart) {
                isOccupied = true;
                conflictingPeriods.push(period);
            }
        });

        return { occupied: isOccupied, periods: conflictingPeriods };
    };


    const getFormattedPeriodTime = (period: IOccupiedPeriod): string => {
        const start = new Date(period.start);
        const end = new Date(period.end);

        const formatTime = (date: Date) => {
            return `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
        };

        return `${formatTime(start)}-${formatTime(end)}`;
    };

    const isSeatSelectable = (seatId: number): boolean => {
        const seat = building.seats.find(s => s.id === seatId);
        if (!seat || seat.is_booked || !seat.is_available) return false;

        return !isSeatOccupied(seatId).occupied;
    };

    const calculateTotal = () => {
        let total = 0;
        selectedSeats.forEach(seatId => {
            const seat = building.seats.find(s => s.id === seatId);
            if (seat) {
                const hours = endHour - startHour;
                total += hours * parseFloat(seat.price.toString());
            }
        });
        return total;
    };

    const checkBalanceSufficiency = () => {
        const total = calculateTotal();
        if (autoPay && userBalance.balance < total) {
            setBalanceError(`Недостаточно средств на балансе.`);
            return false;
        } else {
            setBalanceError('');
            return true;
        }
    };

    const handleDateChange = (date: Date | null) => {
        if (date) {
            setSelectedDate(date);
            setSelectedSeats([]);
        }
    };

    const handleSeatSelect = (seatId: number) => {
        if (!isSeatSelectable(seatId)) return;
        setSelectedSeats(prev => prev.includes(seatId) ? prev.filter(id => id !== seatId) : [...prev, seatId]);
    };

    const handleStartHourChange = (hour: number) => {
        setStartHour(hour);
        if (endHour <= hour) setEndHour(Math.min(23, hour + 1));
        setSelectedSeats([]);
    };

    const handleEndHourChange = (hour: number) => {
        if (hour > startHour) {
            setEndHour(hour);
            setSelectedSeats([]);
        }
    };

    const handleAutoPayChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const checked = e.target.checked;
        setAutoPay(checked);

        if (checked && !checkBalanceSufficiency()) {
            console.log('Недостаточно средств для автоплаты');
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (selectedSeats.length === 0) {
            alert('Выберите хотя бы одно место');
            return;
        }

        if (startHour >= endHour) {
            alert('Время окончания должно быть позже времени начала');
            return;
        }

        for (const seatId of selectedSeats) {
            if (!isSeatSelectable(seatId)) {
                alert(`Место ${building.seats.find(s => s.id === seatId)?.name} теперь занято. Пожалуйста, обновите выбор.`);
                return;
            }
        }

        if (autoPay) {
            const total = calculateTotal();
            if (userBalance.balance < total) {
                if (!window.confirm(`На вашем балансе недостаточно средств (${userBalance.formatted}). Вы можете создать бронь без оплаты сейчас и оплатить позже. Продолжить?`)) {
                    return;
                }
                const proceedWithoutPayment = window.confirm('Создать бронь без оплаты сейчас?');
                if (proceedWithoutPayment) {
                    setAutoPay(false);
                } else {
                    return;
                }
            }
        }

        const startDate = new Date(selectedDate);
        startDate.setHours(startHour, 0, 0, 0);

        const endDate = new Date(selectedDate);
        endDate.setHours(endHour, 0, 0, 0);

        const formatLocalDate = (date: Date) => {
            const pad = (num: number) => num.toString().padStart(2, '0');
            return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
        };

        const formData: IBookingFormData = {
            building_id: building.id,
            seat_ids: selectedSeats,
            booking_date: formatLocalDate(startDate),
            booking_end_date: formatLocalDate(endDate),
            include_overnight: false,
            auto_pay: autoPay
        };

        onSubmit(formData);
    };

    const totalAmount = calculateTotal();
    const isBalanceSufficient = userBalance.balance >= totalAmount;

    const relevantOccupiedPeriods = occupiedPeriods.filter(period => {
        const periodDate = new Date(period.start);
        return periodDate.toDateString() === selectedDate.toDateString();
    });

    const isComponentLoading = loadingBalance || loadingOccupiedPeriods;
    const hasErrors = occupiedPeriodsError;

    return (
        <form onSubmit={handleSubmit}>
            {isComponentLoading ? (
                <LoadingMessage>Загрузка данных...</LoadingMessage>
            ) : hasErrors ? (
                <ErrorMessage>
                    {occupiedPeriodsError}
                </ErrorMessage>
            ) : (
                <>
                    <FormSection>
                        <SectionTitle>Выберите дату</SectionTitle>
                        <StyledDatePicker>
                            <DatePicker
                                selected={selectedDate}
                                onChange={handleDateChange}
                                minDate={new Date()}
                                dateFormat="dd.MM.yyyy"
                                inline
                            />
                        </StyledDatePicker>
                    </FormSection>

                    <FormSection>
                        <SectionTitle>Выберите время</SectionTitle>
                        <TimeSelection>
                            <TimeSelect>
                                <TimeLabel>Начало:</TimeLabel>
                                <TimeSelectElement
                                    value={startHour}
                                    onChange={(e) => handleStartHourChange(parseInt(e.target.value))}
                                    disabled={isLoading || isComponentLoading}
                                >
                                    {startTimeSlots.map(hour => (
                                        <option key={`start-${hour}`} value={hour}>
                                            {hour.toString().padStart(2, '0')}:00
                                        </option>
                                    ))}
                                </TimeSelectElement>
                            </TimeSelect>

                            <TimeDivider>—</TimeDivider>

                            <TimeSelect>
                                <TimeLabel>Окончание:</TimeLabel>
                                <TimeSelectElement
                                    value={endHour}
                                    onChange={(e) => handleEndHourChange(parseInt(e.target.value))}
                                    disabled={isLoading || isComponentLoading}
                                    error={!!timeError}
                                >
                                    {endTimeSlots.map(hour => (
                                        <option
                                            key={`end-${hour}`}
                                            value={hour}
                                            disabled={hour <= startHour}
                                        >
                                            {hour.toString().padStart(2, '0')}:00
                                        </option>
                                    ))}
                                </TimeSelectElement>
                            </TimeSelect>
                        </TimeSelection>

                        {timeError && <TimeErrorMessage>{timeError}</TimeErrorMessage>}

                        <DurationInfo>
                            Длительность: <DurationValue>{endHour - startHour} час(ов)</DurationValue>
                        </DurationInfo>

                        {relevantOccupiedPeriods.length > 0 && (
                            <OccupiedPeriodsList>
                                <SectionTitle>Конфликтующие бронирования:</SectionTitle>
                                {relevantOccupiedPeriods.map((period, index) => (
                                    <OccupiedPeriodItem key={period.id || index}>
                                        <OccupiedPeriodTime>
                                            {getFormattedPeriodTime(period)}
                                        </OccupiedPeriodTime>
                                        <OccupiedPeriodSeats>
                                            {period.seat_names?.join(', ') || period.seat_ids.join(', ')}
                                        </OccupiedPeriodSeats>
                                    </OccupiedPeriodItem>
                                ))}
                            </OccupiedPeriodsList>
                        )}
                    </FormSection>

                    <FormSection>
                        <SectionTitle>Выберите места</SectionTitle>
                        {building.seats.length === 0 ? (
                            <EmptyMessage>Выберите дату для отображения доступных мест</EmptyMessage>
                        ) : (
                            <>
                                <SeatsInfo>
                                    Доступно: {
                                        building.seats.filter(seat => 
                                            !seat.is_booked && seat.is_available && isSeatSelectable(seat.id)
                                        ).length
                                    } из {building.seats.length}
                                </SeatsInfo>
                                <SeatsGrid>
                                    {building.seats.map(seat => {
                                        const isBooked = seat.is_booked || !seat.is_available;
                                        const isSelected = selectedSeats.includes(seat.id);
                                        const seatOccupiedInfo = isSeatOccupied(seat.id);
                                        const isCurrentlyOccupied = seatOccupiedInfo.occupied;
                                        const isSelectable = isSeatSelectable(seat.id);

                                        return (
                                            <SeatCard
                                                key={seat.id}
                                                isBooked={isBooked || isCurrentlyOccupied}
                                                isSelected={isSelected}
                                                onClick={() => handleSeatSelect(seat.id)}
                                                disabled={!isSelectable}
                                            >
                                                <SeatContent>
                                                    <SeatName>{seat.name}</SeatName>
                                                    <SeatPrice>{seat.price} ₽/час</SeatPrice>

                                                    {isBooked && <BookedBadge>Занято</BookedBadge>}
                                                    {isCurrentlyOccupied && !isBooked && (
                                                        <SeatOccupiedInfo>
                                                            <BookedBadge>Занято в это время</BookedBadge>
                                                        </SeatOccupiedInfo>
                                                    )}
                                                    {isSelected && <SelectedBadge>Выбрано</SelectedBadge>}
                                                </SeatContent>

                                                {!isSelectable && <DisabledOverlay />}
                                            </SeatCard>
                                        );
                                    })}
                                </SeatsGrid>
                            </>
                        )}
                    </FormSection>

                    <FormSection>
                        <BalanceInfo>
                            <BalanceLabel>Ваш баланс:</BalanceLabel>
                            <BalanceAmount loading={loadingBalance}>
                                {loadingBalance ? 'Загрузка...' : userBalance.formatted}
                            </BalanceAmount>
                        </BalanceInfo>

                        <AutoPaySection>
                            <AutoPayLabel>
                                <AutoPayCheckbox
                                    type="checkbox"
                                    checked={autoPay}
                                    onChange={handleAutoPayChange}
                                    disabled={isLoading || isComponentLoading}
                                />
                                <AutoPayText>
                                    <AutoPayTitle>Оплатить сейчас</AutoPayTitle>
                                    <AutoPayDescription>
                                        Сумма будет списана с вашего баланса сразу после подтверждения брони
                                    </AutoPayDescription>
                                </AutoPayText>
                            </AutoPayLabel>

                            {autoPay && !isBalanceSufficient && totalAmount > 0 && (
                                <BalanceWarning>
                                    Недостаточно средств для оплаты.
                                    {balanceError && <BalanceErrorDetail>{balanceError}</BalanceErrorDetail>}
                                </BalanceWarning>
                            )}

                            {autoPay && isBalanceSufficient && totalAmount > 0 && (
                                <BalanceSuccess>
                                    На балансе достаточно средств для оплаты
                                </BalanceSuccess>
                            )}
                        </AutoPaySection>
                    </FormSection>

                    <FormSection>
                        <Summary>
                            <SummaryRow>
                                <SummaryLabel>Выбрано мест:</SummaryLabel>
                                <SummaryValue>{selectedSeats.length}</SummaryValue>
                            </SummaryRow>
                            <SummaryRow>
                                <SummaryLabel>Длительность:</SummaryLabel>
                                <SummaryValue>{endHour - startHour} ч</SummaryValue>
                            </SummaryRow>
                            <SummaryRow>
                                <SummaryLabel>Время:</SummaryLabel>
                                <SummaryValue>
                                    {startHour.toString().padStart(2, '0')}:00 - {endHour.toString().padStart(2, '0')}:00
                                </SummaryValue>
                            </SummaryRow>
                            <SummaryRow>
                                <SummaryLabel>Стоимость за час:</SummaryLabel>
                                <SummaryValue>
                                    {selectedSeats.length > 0
                                        ? (parseFloat(building.seats.find(s => s.id === selectedSeats[0])?.price.toString() || '0')).toFixed(2)
                                        : '0.00'
                                    } ₽ × {endHour - startHour} ч
                                </SummaryValue>
                            </SummaryRow>

                            {!autoPay && (
                                <SummaryRow>
                                    <SummaryLabel>Статус оплаты:</SummaryLabel>
                                    <SummaryValue style={{ color: '#ed8936', fontWeight: 600 }}>
                                        Будет ожидать оплаты
                                    </SummaryValue>
                                </SummaryRow>
                            )}

                            <TotalRow>
                                <TotalLabel>Итого к оплате:</TotalLabel>
                                <TotalValue>{totalAmount.toFixed(2)} ₽</TotalValue>
                            </TotalRow>
                        </Summary>
                    </FormSection>
                </>
            )}

            <ButtonGroup>
                <CancelButton
                    type="button"
                    onClick={onClose}
                    disabled={isLoading || isComponentLoading}
                >
                    Отмена
                </CancelButton>
                <SubmitButton
                    type="submit"
                    disabled={isLoading || isComponentLoading || selectedSeats.length === 0 || !!timeError}
                    warning={autoPay && !isBalanceSufficient}
                >
                    {isLoading
                        ? 'Бронируем...'
                        : autoPay
                            ? (isBalanceSufficient ? 'Забронировать и оплатить' : 'Забронировать без оплаты')
                            : 'Забронировать'
                    }
                </SubmitButton>
            </ButtonGroup>
        </form>
    );
};

export default PoolBooking;