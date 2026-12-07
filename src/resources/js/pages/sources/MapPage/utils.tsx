import { BuildingType, IBuilding } from "@/pages/sources/common";

export const getBuildingTypeLabel = (type: BuildingType) => {
    switch(type) {
        case BuildingType.GAZEBO: return 'Беседка';
        case BuildingType.COTTAGE: return 'Коттедж';
        case BuildingType.POOL: return 'Бассейн';
        default: return type;
    };
};

export const renderPriceInfo = (building: IBuilding) => {
    const hourlyPrice = building.price_per_hour ? `${building.price_per_hour} ₽/час` : 'Цена не указана';
    if (building.type === BuildingType.COTTAGE && building.price_per_night) {
        return (
            <>
                <p>{hourlyPrice}</p>
                <p>{building.price_per_night} ₽/ночь</p>
            </>
        );
    };
    return <p>{hourlyPrice}</p>;
};
