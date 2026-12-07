import { BuildingType } from "@/pages/sources/common";

export const EMPTY_BUILDING_DATA = {
    type: BuildingType.GAZEBO,
    name: '',
    description: '',
    price_per_night: 0,
    price_per_hour: 0,
    capacity: 4,
    left_position: 100,
    top_position: 100,
    is_available: true,
};
