import { MapSidebarProps } from "../../types";
import { BuildingForm } from "./BuildingForm";
import {
    ActionButton,
    AddButton,
    AvailabilityText,
    BuildingActions,
    BuildingCard,
    BuildingDetails,
    BuildingHeader,
    BuildingName,
    BuildingsList,
    BuildingType,
    CapacityText,
    DetailsContainer,
    EmptyListMessage,
    Modal,
    ModalContent,
    PositionText,
    SidebarHeader,
    SidebarWrapper
} from "./styles";
import { getBuildingTypeLabel, renderPriceInfo } from "../../utils";

const MapSidebar: React.FC<MapSidebarProps> = ({
    buildings,
    draggedBuilding,
    showModal,
    editingBuilding,
    onDragStart,
    onEdit,
    onDelete,
    onCreate,
    onModalSubmit,
    onModalCancel
}) => {
    return (
        <SidebarWrapper>
            <SidebarHeader>
                <AddButton onClick={onCreate}>+ Добавить постройку</AddButton>
            </SidebarHeader>
            <BuildingsList>
                {!buildings.length ? (
                    <EmptyListMessage> Нет добавленных построек </EmptyListMessage>
                ) : (
                    buildings.map(building => (
                        <BuildingCard
                            key={building.id}
                            $isDragging={draggedBuilding?.id === building.id}
                            draggable
                            onDragStart={() => onDragStart(building)}
                            $type={building.type}
                        >
                            <BuildingHeader>
                                <BuildingName $type={building.type}>{building.name || 'Без названия'}</BuildingName>
                                <BuildingType $type={building.type}>{getBuildingTypeLabel(building.type)}</BuildingType>
                            </BuildingHeader>
                            <BuildingDetails>
                                <DetailsContainer>
                                    {renderPriceInfo(building)}
                                    <CapacityText>Вместимость: {building.capacity} чел.</CapacityText>
                                    <PositionText>Позиция: {building.left_position}px, {building.top_position}px</PositionText>
                                    <AvailabilityText $isAvailable={building.is_available}>{building.is_available ? 'Доступно' : 'Недоступно'}</AvailabilityText>
                                </DetailsContainer>
                            </BuildingDetails>
                            <BuildingActions>
                                <ActionButton $variant="edit" $type={building.type} onClick={() => onEdit(building)}>
                                    Редактировать
                                </ActionButton>
                                <ActionButton $variant="delete" onClick={() => onDelete(building)}>
                                    Удалить
                                </ActionButton>
                            </BuildingActions>
                        </BuildingCard>
                    ))
                )}
            </BuildingsList>
            <Modal $show={showModal}>
                <ModalContent>
                    <BuildingForm
                        building={editingBuilding}
                        onSubmit={onModalSubmit}
                        onCancel={onModalCancel}
                    />
                </ModalContent>
            </Modal>
        </SidebarWrapper>
    );
};

export default MapSidebar;
