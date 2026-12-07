import { useState, useCallback, useRef } from 'react';
import { router, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/AppLayout';
import { BookingModal, IBuildingFormData, MapCanvas, MapPageProps, MapSidebar, PageContainer, RentalItem } from './sources/MapPage';
import { IBuilding } from './sources/common';

const MapPage: React.FC = () => {
    const { buildings } = usePage<MapPageProps>().props;
    const draggedBuildingRef = useRef<IBuilding | null>(null);
    const [showModal, setShowModal] = useState<boolean>(false);
    const [showBookingModal, setShowBookingModal] = useState<boolean>(false);
    const [editingBuilding, setEditingBuilding] = useState<IBuilding | null>(null);
    const [selectedBuilding, setSelectedBuilding] = useState<IBuilding | null>(null);
    const mapCanvasRef = useRef<HTMLDivElement>(null);

    const refreshBuildingsData = useCallback(() => {
        router.reload({ only: ['buildings'] });
    }, []);

    const handleShowSeats = (building: IBuilding) => {
        setSelectedBuilding(building);
        setShowBookingModal(true);
    };

    const handleDragStart = (building: IBuilding) => {
        draggedBuildingRef.current = building;
    };

    const handleDragOver = useCallback((event: React.DragEvent) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    const handleDragEnd = useCallback((event: React.DragEvent) => {
        event.preventDefault();

        if (!draggedBuildingRef.current || !mapCanvasRef.current) return;

        const mapRect = mapCanvasRef.current.getBoundingClientRect();
        const left = event.clientX - mapRect.left - 25;
        const top = event.clientY - mapRect.top - 25;

        const maxLeft = mapRect.width - 50;
        const maxTop = mapRect.height - 50;

        const newPosition = {
            left_position: Math.max(0, Math.min(maxLeft, Math.round(left))),
            top_position: Math.max(0, Math.min(maxTop, Math.round(top)))
        };

        router.patch(`/buildings/${draggedBuildingRef.current.id}/position`, newPosition, {
            preserveScroll: true,
            onFinish: () => {
                draggedBuildingRef.current = null;
            }
        });
    }, []);

    const handleEdit = (building: IBuilding) => {
        setEditingBuilding(building);
        setShowModal(true);
    };

    const handleDelete = (building: IBuilding) => {
        router.delete(`/buildings/${building.id}`, {
            preserveScroll: true,
            onSuccess: () => {
                refreshBuildingsData();
            }
        });
    };

    const handleCreate = () => {
        setEditingBuilding(null);
        setShowModal(true);
    };

    const handleModalSubmit = (data: IBuildingFormData) => {
        if (editingBuilding) {
            router.put(`/buildings/${editingBuilding.id}`, data, {
                preserveScroll: true,
                onSuccess: () => {
                    setShowModal(false);
                    setEditingBuilding(null);
                    refreshBuildingsData();
                }
            });
        } else {
            router.post('/buildings', data, {
                preserveScroll: true,
                onSuccess: () => {
                    setShowModal(false);
                    refreshBuildingsData();
                }
            });
        }
    };

    const handleModalCancel = () => {
        setShowModal(false);
        setEditingBuilding(null);
    };

    const handleBookingModalClose = () => {
        setShowBookingModal(false);
        setSelectedBuilding(null);
    };

    return (
        <AppLayout>
            <PageContainer>
                <MapSidebar
                    buildings={buildings}
                    draggedBuilding={draggedBuildingRef.current}
                    showModal={showModal}
                    editingBuilding={editingBuilding}
                    onDragStart={handleDragStart}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onCreate={handleCreate}
                    onModalSubmit={handleModalSubmit}
                    onModalCancel={handleModalCancel}
                />
                <MapCanvas
                    ref={mapCanvasRef}
                    onDragOver={handleDragOver}
                    onDrop={handleDragEnd}
                >
                    <img src="/images/map.jpg" alt="Map" />
                    {buildings.map(building => (
                        <RentalItem
                            key={building.id}
                            building={building}
                            onDragStart={handleDragStart}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                            onShowSeats={handleShowSeats}
                        />
                    ))}
                </MapCanvas>
                {selectedBuilding && (
                    <BookingModal
                        building={selectedBuilding}
                        isOpen={showBookingModal}
                        onClose={handleBookingModalClose}
                        onBookingSuccess={refreshBuildingsData}
                    />
                )}
            </PageContainer>
        </AppLayout>
    );
};

export default MapPage;
