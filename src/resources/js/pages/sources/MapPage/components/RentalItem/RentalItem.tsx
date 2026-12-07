import { useState } from 'react';
import { RentalItemContainer, TooltipTitle, TooltipText, TooltipHint, Tooltip, TooltipContent, UnavailableText } from './styles';
import { RentalItemProps } from '../../types';
import { BuildingType } from '@/pages/sources/common';
import { getBuildingTypeLabel } from '../../utils';

const RentalItem: React.FC<RentalItemProps> = ({ building, onDragStart, onShowSeats }) => {
    const [showTooltip, setShowTooltip] = useState<boolean>(false);

    const handleMouseEnter = () => setShowTooltip(true);
    const handleMouseLeave = () => setShowTooltip(false);

    const handleClick = () => {
        if (building.is_available) onShowSeats(building);
    };

    const handleDragStart = () => onDragStart(building);

    const isAvailable = building.is_available;

    return (
        <RentalItemContainer
            $left={building.left_position}
            $top={building.top_position}
            $type={building.type}
            $available={isAvailable}
            onClick={handleClick}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            draggable
            onDragStart={handleDragStart}
        >
            <Tooltip $show={showTooltip}>
                <TooltipContent>
                    <TooltipTitle>{building.name}</TooltipTitle>
                    <TooltipText>Тип: {getBuildingTypeLabel(building.type)}</TooltipText>
                    <TooltipText>Мест: {building.capacity}</TooltipText>
                    {building.type === BuildingType.COTTAGE && <TooltipText>Цена: {building.price_per_night} ₽/ночевка</TooltipText>}
                    <TooltipText>Цена: {building.price_per_hour} ₽/час</TooltipText>
                    {isAvailable ? (
                        <TooltipHint>Открыть меню бронирования</TooltipHint>
                    ) : (
                        <UnavailableText>Недоступно</UnavailableText>
                    )}
                </TooltipContent>
            </Tooltip>
        </RentalItemContainer>
    );
};

export default RentalItem;
