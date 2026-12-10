import { useState, useEffect, useCallback } from 'react';
import { IBookingFormData, IDateRange, IOccupiedPeriod, IOccupiedPeriodsData } from '../../types';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import { FormSection, SectionTitle, DateRangeContainer, DateSection, DateLabel, StyledDatePicker, TimeSelection, TimeLabel, TimeSelectElement, DurationSummary, DurationItem, DurationLabel, DurationValue, CostCalculation, CalculationRow, CalculationLabel, CalculationValue, BalanceInfo, BalanceLabel, BalanceAmount, AutoPaySection, AutoPayLabel, AutoPayCheckbox, AutoPayText, AutoPayTitle, AutoPayDescription, BalanceWarning, BalanceErrorDetail, BalanceSuccess, ButtonGroup, CancelButton, SubmitButton, CapacityIcon, TimeIcon, PriceIcon, CottageCard, CottageContent, CottageName, CottageDescription, CottagePrice, CottageCapacity, CottageInfo, FeatureList, FeatureItem, OccupiedPeriodsList, OccupiedPeriodItem, OccupiedPeriodTime, OccupiedPeriodSeats, DisabledOverlay, LoadingMessage, ErrorMessage, WarningMessage, ValidationError, TotalRow } from './styles';
import { IBuilding, IUserBalance } from '@/pages/sources/common';

interface CottageBookingProps {
    building: IBuilding;
    isLoading: boolean;
    onSubmit: (data: IBookingFormData) => void;
    onClose: () => void;
}

export const CottageBooking: React.FC<CottageBookingProps> = ({
    building,
    isLoading,
    onSubmit,
    onClose
}) => {
    const today = new Date();
    const [dateRange, setDateRange] = useState<IDateRange>({
        startDate: today,
        endDate: new Date(today.getTime() + 24 * 60 * 60 * 1000),
        startTime: 10,
        endTime: 18,
    });

    const [validationError, setValidationError] = useState<string>('');
    const [userBalance, setUserBalance] = useState<IUserBalance>({ balance: 0, formatted: '0.00 ₽', has_sufficient_balance: true });
    const [autoPay, setAutoPay] = useState<boolean>(true);
    const [loadingBalance, setLoadingBalance] = useState<boolean>(false);
    const [balanceError, setBalanceError] = useState<string>('');
    const [occupiedPeriods, setOccupiedPeriods] = useState<IOccupiedPeriod[]>([]);
    const [loadingOccupiedPeriods, setLoadingOccupiedPeriods] = useState<boolean>(true);
    const [occupiedPeriodsError, setOccupiedPeriodsError] = useState<string>('');
    const [relevantOccupiedPeriods, setRelevantOccupiedPeriods] = useState<IOccupiedPeriod[]>([]);

    const timeSlots = Array.from({ length: 15 }, (_, i) => i + 8);

    useEffect(() => {
        fetchUserBalance();
        fetchOccupiedPeriodsForMonth();
    }, [building.id]);

    useEffect(() => {
        const { startDate, endDate, startTime, endTime } = dateRange;

        if (!startDate || !endDate) {
            setRelevantOccupiedPeriods([]);
            return;
        }

        const selectedStart = new Date(startDate);
        selectedStart.setHours(startTime, 0, 0, 0);

        const selectedEnd = new Date(endDate);
        selectedEnd.setHours(endTime, 0, 0, 0);

        const relevantPeriods = occupiedPeriods.filter(period => {
            const periodStart = new Date(period.start);
            const periodEnd = new Date(period.end);

            return selectedStart < periodEnd && selectedEnd > periodStart;
        });

        setRelevantOccupiedPeriods(relevantPeriods);
    }, [dateRange, occupiedPeriods]);

    const calculateBookingDetails = useCallback(() => {
        const { startDate, endDate, startTime, endTime } = dateRange;

        if (!startDate || !endDate) {
            return { dayHours: 0, overnightCount: 0, totalDays: 0, totalHours: 0, dayCost: 0, overnightCost: 0, totalCost: 0 };
        };

        const startDateTime = new Date(startDate);
        startDateTime.setHours(startTime, 0, 0, 0);

        const endDateTime = new Date(endDate);
        endDateTime.setHours(endTime, 0, 0, 0);

        if (startDateTime >= endDateTime) {
            return { dayHours: 0, overnightCount: 0, totalDays: 0, totalHours: 0, dayCost: 0, overnightCost: 0, totalCost: 0 };
        };

        let dayHours = 0;
        let overnightCount = 0;

        const pricePerHour = building.price_per_hour ?? 0;
        const pricePerNight = building.price_per_night ?? 0;

        // Для расчета ночевок, считаем полночь между датами
        const currentMidnight = new Date(startDate);
        currentMidnight.setHours(0, 0, 0, 0);
        currentMidnight.setDate(currentMidnight.getDate() + 1); // Полночь следующего дня

        const endMidnight = new Date(endDate);
        endMidnight.setHours(0, 0, 0, 0);

        // Считаем ночевки (каждая полночь между началом и концом)
        while (currentMidnight <= endMidnight) {
            // Если бронь захватывает эту полночь
            if (currentMidnight > startDateTime && currentMidnight < endDateTime) overnightCount++;
            currentMidnight.setDate(currentMidnight.getDate() + 1);
        }

        // Рассчитываем дневные часы
        // Идем по каждому часу в промежутке
        const currentHour = new Date(startDateTime);
        const endHour = new Date(endDateTime);

        while (currentHour < endHour) {
            const hour = currentHour.getHours();
            if (hour >= 8 && hour < 23) dayHours++;
            currentHour.setHours(currentHour.getHours() + 1);
        }

        // Расчет стоимости
        const dayCost = dayHours * pricePerHour * building.capacity;
        const overnightCost = overnightCount * pricePerNight * building.capacity;
        const totalCost = dayCost + overnightCost;

        const totalHours = (endDateTime.getTime() - startDateTime.getTime()) / (1000 * 60 * 60);
        const totalDays = Math.ceil(totalHours / 24);

        return { dayHours, overnightCount, totalDays, totalHours, dayCost, overnightCost, totalCost };
    }, [dateRange, building]);

    // Валидация при изменении дат
    useEffect(() => {
        const { startDate, endDate, startTime, endTime } = dateRange;

        if (!startDate || !endDate) {
            setValidationError('Выберите даты начала и окончания');
            return;
        }

        // Создаем полные даты с временем
        const startDateTime = new Date(startDate);
        startDateTime.setHours(startTime, 0, 0, 0);

        const endDateTime = new Date(endDate);
        endDateTime.setHours(endTime, 0, 0, 0);

        // Проверяем, что начало раньше конца
        if (startDateTime >= endDateTime) {
            setValidationError('Дата и время окончания должны быть позже даты и времени начала');
            return;
        }

        // Минимальное бронирование - 2 часа
        const durationHours = (endDateTime.getTime() - startDateTime.getTime()) / (1000 * 60 * 60);
        if (durationHours < 2) {
            setValidationError('Минимальное время бронирования - 2 часа');
            return;
        }

        // Максимальное бронирование - 30 дней
        if (durationHours > 30 * 24) {
            setValidationError('Максимальное время бронирование - 30 дней');
            return;
        }

        setValidationError('');
    }, [dateRange]);

    // Проверка баланса при изменении дат или автооплаты
    useEffect(() => {
        const { totalCost } = calculateBookingDetails();
        if (autoPay && userBalance.balance < totalCost) {
            setBalanceError(`Недостаточно средств на балансе. Необходимо: ${totalCost.toFixed(2)} ₽, доступно: ${userBalance.formatted}`);
        } else {
            setBalanceError('');
        }
    }, [calculateBookingDetails, autoPay, userBalance.balance, userBalance.formatted]);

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

    const fetchOccupiedPeriodsForMonth = async () => {
        try {
            setLoadingOccupiedPeriods(true);
            setOccupiedPeriodsError('');

            const currentMonth = new Date().getMonth() + 1;
            const currentYear = new Date().getFullYear();

            // const response = await fetch(`/buildings/${building.id}/occupied-cottage-periods?month=${currentMonth}&year=${currentYear}`);

            // if (response.ok) {
            //     const data: IOccupiedPeriodsData = await response.json();
            //     setOccupiedPeriods(data.occupied_periods || []);
            // } else {
            //     setOccupiedPeriodsError('Не удалось загрузить информацию о занятых периодах');
            // }
        } catch (error) {
            console.error('Ошибка загрузки занятых периодов:', error);
            setOccupiedPeriodsError('Ошибка при загрузке занятых периодов');
        } finally {
            setLoadingOccupiedPeriods(false);
        }
    };

    const isTimeSlotOccupied = (date: Date, hour: number): boolean => {
        const dateTime = new Date(date);
        dateTime.setHours(hour, 0, 0, 0);

        return occupiedPeriods.some(period => {
            const periodStart = new Date(period.start);
            const periodEnd = new Date(period.end);

            return dateTime >= periodStart && dateTime < periodEnd;
        });
    };

    const isDayFullyOccupied = (date: Date): boolean => {
        const dayStart = new Date(date);
        dayStart.setHours(0, 0, 0, 0);

        const dayEnd = new Date(date);
        dayEnd.setHours(23, 59, 59, 999);

        return occupiedPeriods.some(period => {
            const periodStart = new Date(period.start);
            const periodEnd = new Date(period.end);

            return periodStart <= dayStart && periodEnd >= dayEnd;
        });
    };

    // Проверяем, занята ли часть дня
    const isDayPartiallyOccupied = (date: Date): boolean => {
        const dayStart = new Date(date);
        dayStart.setHours(0, 0, 0, 0);

        const dayEnd = new Date(date);
        dayEnd.setHours(23, 59, 59, 999);

        // Проверяем, есть ли бронирование, которое частично занимает этот день
        return occupiedPeriods.some(period => {
            const periodStart = new Date(period.start);
            const periodEnd = new Date(period.end);

            return (periodStart < dayEnd && periodEnd > dayStart);
        });
    };

    const handleDateChange = (type: 'start' | 'end', date: Date | null) => {
        if (!date) return;

        if (isDayFullyOccupied(date)) {
            alert('Этот день полностью занят. Пожалуйста, выберите другую дату.');
            return;
        }

        setDateRange(prev => ({ ...prev, [type === 'start' ? 'startDate' : 'endDate']: date }));
    };

    const handleTimeChange = (type: 'start' | 'end', hour: number) => {
        const { startDate, endDate } = dateRange;
        const date = type === 'start' ? startDate : endDate;

        if (!date) return;

        if (isTimeSlotOccupied(date, hour)) {
            const timeStr = hour.toString().padStart(2, '0') + ':00';
            alert(`Время ${timeStr} уже занято. Пожалуйста, выберите другое время.`);
            return;
        }

        setDateRange(prev => ({ ...prev, [type === 'start' ? 'startTime' : 'endTime']: hour }));
    };

    const handleAutoPayChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const checked = e.target.checked;
        setAutoPay(checked);
    };

    const isDateOccupied = (date: Date): boolean => {
        return isDayFullyOccupied(date);
    };

    const isDatePartiallyOccupied = (date: Date): boolean => {
        return isDayPartiallyOccupied(date);
    };

    const getDayClassName = (date: Date): string => {
        if (isDateOccupied(date)) {
            return 'react-datepicker__day--occupied';
        } else if (isDatePartiallyOccupied(date)) {
            return 'react-datepicker__day--partially-occupied';
        }
        return '';
    };

    const getFormattedPeriodTime = (period: IOccupiedPeriod): string => {
        const start = new Date(period.start);
        const end = new Date(period.end);

        const formatTime = (date: Date) => {
            return `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
        };

        const formatDate = (date: Date) => {
            return `${date.getDate().toString().padStart(2, '0')}.${(date.getMonth() + 1).toString().padStart(2, '0')}.${date.getFullYear()}`;
        };

        // Если даты отличаются, показываем обе даты
        if (start.toDateString() !== end.toDateString()) {
            return `${formatDate(start)} ${formatTime(start)} - ${formatDate(end)} ${formatTime(end)}`;
        }

        return `${formatDate(start)} ${formatTime(start)}-${formatTime(end)}`;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (validationError) {
            alert('Пожалуйста, исправьте ошибки в выборе даты и времени');
            return;
        }

        const { startDate, endDate, startTime, endTime } = dateRange;
        if (!startDate || !endDate) return;

        // Создаем даты с временем
        const startDateTime = new Date(startDate);
        startDateTime.setHours(startTime, 0, 0, 0);

        const endDateTime = new Date(endDate);
        endDateTime.setHours(endTime, 0, 0, 0);

        // Проверяем пересечение с занятыми периодами
        if (relevantOccupiedPeriods.length > 0) {
            alert('Выбранный период пересекается с существующими бронированиями. Пожалуйста, выберите другое время.');
            return;
        }

        // Получаем все места коттеджа
        const seatIds = building.seats?.map(seat => seat.id) || [];

        if (seatIds.length === 0) {
            alert('В этом коттедже нет доступных мест');
            return;
        }

        const { totalCost, overnightCount } = calculateBookingDetails();

        const formatLocalDate = (date: Date) => {
            const pad = (num: number) => num.toString().padStart(2, '0');
            return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
        };

        if (autoPay && userBalance.balance < totalCost) {
            if (!window.confirm(`На вашем балансе недостаточно средств (${userBalance.formatted}). Вы можете создать бронь без оплаты сейчас и оплатить позже. Продолжить?`)) {
                return;
            }

            const proceedWithoutPayment = window.confirm('Создать бронь без оплаты сейчас?');
            if (proceedWithoutPayment) {
                const formData: IBookingFormData = {
                    building_id: building.id,
                    seat_ids: seatIds,
                    booking_date: formatLocalDate(startDateTime),
                    booking_end_date: formatLocalDate(endDateTime),
                    include_overnight: overnightCount > 0,
                    total_overnights: overnightCount,
                    auto_pay: false
                };
                onSubmit(formData);
                return;
            } else return;
        }
        const formData: IBookingFormData = {
            building_id: building.id,
            seat_ids: seatIds,
            booking_date: formatLocalDate(startDateTime),
            booking_end_date: formatLocalDate(endDateTime),
            include_overnight: overnightCount > 0,
            total_overnights: overnightCount,
            auto_pay: autoPay
        };
        onSubmit(formData);
    };

    const bookingDetails = calculateBookingDetails();
    const isBalanceSufficient = userBalance.balance >= bookingDetails.totalCost;
    const pricePerHour = building.price_per_hour ? parseFloat(building.price_per_hour.toString()) : 0;
    const pricePerNight = building.price_per_night ? parseFloat(building.price_per_night.toString()) : 0;
    const isPeriodOccupied = relevantOccupiedPeriods.length > 0;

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
                        <SectionTitle>Выберите период бронирования</SectionTitle>
                        <DateRangeContainer>
                            <DateSection>
                                <DateLabel>Дата заселения</DateLabel>
                                <StyledDatePicker>
                                    <DatePicker
                                        selected={dateRange.startDate}
                                        onChange={(date) => handleDateChange('start', date)}
                                        minDate={today}
                                        dateFormat="dd.MM.yyyy"
                                        inline
                                        dayClassName={getDayClassName}
                                        filterDate={(date) => {return !isDateOccupied(date);}}
                                    />
                                </StyledDatePicker>
                                <TimeSelection>
                                    <TimeLabel>Время заселения:</TimeLabel>
                                    <TimeSelectElement
                                        value={dateRange.startTime}
                                        onChange={(e) => handleTimeChange('start', parseInt(e.target.value))}
                                        disabled={isLoading || isComponentLoading}
                                    >
                                        {timeSlots.map(hour => {
                                            const isDisabled = dateRange.startDate ? isTimeSlotOccupied(dateRange.startDate, hour) : false;
                                            return (
                                                <option
                                                    key={`start-${hour}`}
                                                    value={hour}
                                                    disabled={isDisabled}
                                                    style={isDisabled ? { color: '#ccc' } : {}}
                                                >
                                                    {hour.toString().padStart(2, '0')}:00
                                                    {isDisabled ? ' (занято)' : ''}
                                                </option>
                                            );
                                        })}
                                    </TimeSelectElement>
                                </TimeSelection>
                            </DateSection>
                            <DateSection>
                                <DateLabel>Дата выселения</DateLabel>
                                <StyledDatePicker>
                                    <DatePicker
                                        selected={dateRange.endDate}
                                        onChange={(date) => handleDateChange('end', date)}
                                        minDate={dateRange.startDate || today}
                                        dateFormat="dd.MM.yyyy"
                                        inline
                                        dayClassName={getDayClassName}
                                        filterDate={(date) => {return !isDateOccupied(date);}}
                                    />
                                </StyledDatePicker>
                                <TimeSelection>
                                    <TimeLabel>Время выселения:</TimeLabel>
                                    <TimeSelectElement
                                        value={dateRange.endTime}
                                        onChange={(e) => handleTimeChange('end', parseInt(e.target.value))}
                                        disabled={isLoading || isComponentLoading}
                                    >
                                        {timeSlots.map(hour => {
                                            const isDisabled = dateRange.endDate ? isTimeSlotOccupied(dateRange.endDate, hour) : false;
                                            return (
                                                <option
                                                    key={`end-${hour}`}
                                                    value={hour}
                                                    disabled={isDisabled}
                                                    style={isDisabled ? { color: '#ccc' } : {}}
                                                >
                                                    {hour.toString().padStart(2, '0')}:00
                                                    {isDisabled ? ' (занято)' : ''}
                                                </option>
                                            );
                                        })}
                                    </TimeSelectElement>
                                </TimeSelection>
                            </DateSection>
                        </DateRangeContainer>

                        {validationError && <ValidationError>{validationError}</ValidationError>}

                        <DurationSummary>
                            <DurationItem>
                                <DurationLabel>Общая длительность:</DurationLabel>
                                <DurationValue>
                                    {bookingDetails.totalDays} дней ({bookingDetails.totalHours.toFixed(1)} часов)
                                </DurationValue>
                            </DurationItem>
                        </DurationSummary>

                        {relevantOccupiedPeriods.length > 0 && (
                            <OccupiedPeriodsList>
                                <SectionTitle>Конфликтующие бронирования:</SectionTitle>
                                {relevantOccupiedPeriods.map((period, index) => (
                                    <OccupiedPeriodItem key={period.id || index}>
                                        <OccupiedPeriodTime>
                                            {getFormattedPeriodTime(period)}
                                        </OccupiedPeriodTime>
                                        <OccupiedPeriodSeats>
                                            Весь коттедж
                                        </OccupiedPeriodSeats>
                                    </OccupiedPeriodItem>
                                ))}
                            </OccupiedPeriodsList>
                        )}
                    </FormSection>

                    <FormSection>
                        <SectionTitle>Коттедж</SectionTitle>

                        <CottageInfo>
                            <CottageCard
                                isBooked={isPeriodOccupied}
                                isSelected={true}
                                disabled={isPeriodOccupied}
                            >
                                <CottageContent>
                                    <CottageName>{building.name}</CottageName>
                                    <CottageDescription>{building.description}</CottageDescription>

                                    <FeatureList>
                                        <FeatureItem>
                                            <CapacityIcon />
                                            <span>Вместимость: до {building.capacity} чел.</span>
                                        </FeatureItem>
                                        <FeatureItem>
                                            <PriceIcon />
                                            <span>Стоимость за час: {pricePerHour.toFixed(2)} ₽/место</span>
                                        </FeatureItem>
                                        <FeatureItem>
                                            <PriceIcon />
                                            <span>Стоимость за ночь: {pricePerNight.toFixed(2)} ₽/место</span>
                                        </FeatureItem>
                                        <FeatureItem>
                                            <TimeIcon />
                                            <span>Минимальное время: 1 час</span>
                                        </FeatureItem>
                                    </FeatureList>

                                    <CottagePrice>{building.capacity * pricePerHour} ₽/час за весь коттедж</CottagePrice>
                                    <CottageCapacity>Вмещает до {building.capacity} человек</CottageCapacity>
                                </CottageContent>

                                {isPeriodOccupied && <DisabledOverlay />}
                            </CottageCard>
                        </CottageInfo>

                        {isPeriodOccupied && <WarningMessage>Коттедж занят в выбранный период. Выберите другие время и дату.</WarningMessage>}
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

                            {autoPay && !isBalanceSufficient && bookingDetails.totalCost > 0 && (
                                <BalanceWarning>
                                    Недостаточно средств для оплаты.
                                    {balanceError && <BalanceErrorDetail>{balanceError}</BalanceErrorDetail>}
                                </BalanceWarning>
                            )}

                            {autoPay && isBalanceSufficient && bookingDetails.totalCost > 0 && (
                                <BalanceSuccess>
                                    На балансе достаточно средств для оплаты
                                </BalanceSuccess>
                            )}
                        </AutoPaySection>
                    </FormSection>

                    <FormSection>
                        <CostCalculation>
                            <CalculationRow>
                                <CalculationLabel>Вместимость:</CalculationLabel>
                                <CalculationValue>до {building.seats.length} человек</CalculationValue>
                            </CalculationRow>

                            <CalculationRow>
                                <CalculationLabel>Дневные часы ({bookingDetails.dayHours} ч):</CalculationLabel>
                                <CalculationValue>
                                    {bookingDetails.dayHours} ч × {pricePerHour.toFixed(2)} ₽ × {building.capacity} мест = {bookingDetails.dayCost.toFixed(2)} ₽
                                </CalculationValue>
                            </CalculationRow>

                            {bookingDetails.overnightCount > 0 && (
                                <CalculationRow>
                                    <CalculationLabel>Ночевки ({bookingDetails.overnightCount} ноч.):</CalculationLabel>
                                    <CalculationValue>
                                        {bookingDetails.overnightCount} ноч. × {pricePerNight.toFixed(2)} ₽ × {building.capacity} мест = {bookingDetails.overnightCost.toFixed(2)} ₽
                                    </CalculationValue>
                                </CalculationRow>
                            )}

                            <TotalRow>
                                <CalculationLabel $highlight={true}>Итого к оплате:</CalculationLabel>
                                <CalculationValue $highlight={true}>
                                    {bookingDetails.totalCost.toFixed(2)} ₽
                                </CalculationValue>
                            </TotalRow>
                        </CostCalculation>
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
                    disabled={isLoading || isComponentLoading || isPeriodOccupied || !!validationError || bookingDetails.totalCost === 0}
                    $warning={autoPay && !isBalanceSufficient}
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

export default CottageBooking;
