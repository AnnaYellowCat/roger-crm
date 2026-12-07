import { useState, useEffect } from 'react';
import { FormGroup, TextArea, FormActions, Form, Input, Label, Select, Button, ModalTitle } from './styles';
import { BuildingFormProps } from '../../../types';
import { BuildingType } from '@/pages/sources/common';
import { EMPTY_BUILDING_DATA } from './consts';
import { getBuildingTypeLabel } from '../../../utils';

const BuildingForm: React.FC<BuildingFormProps> = ({ building, onSubmit, onCancel }) => {
    const [formData, setFormData] = useState(EMPTY_BUILDING_DATA);

    const showOvernightPrice = formData.type === BuildingType.COTTAGE;

    useEffect(() => {
        if (building) {
            setFormData({
                type: building.type || BuildingType.GAZEBO,
                name: building.name || '',
                description: building.description || '',
                price_per_night: building.price_per_night || 0,
                price_per_hour: building.price_per_hour || 0,
                capacity: building.capacity || 4,
                left_position: building.left_position || 100,
                top_position: building.top_position || 100,
                is_available: building.is_available ?? true,
            });
        } else setFormData(EMPTY_BUILDING_DATA);
    }, [building]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };

    const handleInputChange = (field: string, value: unknown) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    return (
        <Form onSubmit={handleSubmit}>
            <ModalTitle>{building ? `Редактировать ${getBuildingTypeLabel(building.type)}` : 'Создать постройку'}</ModalTitle>

            {!building && <FormGroup>
                <Label>Тип постройки</Label>
                <Select value={formData.type} onChange={(e) => handleInputChange('type', e.target.value)}>
                    <option value={BuildingType.GAZEBO}>Беседка</option>
                    <option value={BuildingType.COTTAGE}>Коттедж</option>
                    <option value={BuildingType.POOL}>Бассейн</option>
                </Select>
            </FormGroup>}

            <FormGroup>
                <Label>Название</Label>
                <Input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    required
                    placeholder="Например, Беседка №1"
                />
            </FormGroup>

            <FormGroup>
                <Label>Описание</Label>
                <TextArea
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    rows={3}
                    placeholder="Опишите особенности постройки..."
                />
            </FormGroup>

            <FormGroup>
                <Label>Цена за час (с 8:00 до 23:00 в ₽)</Label>
                <Input
                    type="number"
                    value={formData.price_per_hour}
                    onChange={(e) => handleInputChange('price_per_hour', e.target.value)}
                    min="0"
                    step="0.01"
                    required
                    placeholder="Например, 1500"
                />
            </FormGroup>

            {showOvernightPrice && (
                <FormGroup>
                    <Label>Цена за ночь (с 23:00 до 8:00 в ₽)</Label>
                    <Input
                        type="number"
                        value={formData.price_per_night}
                        onChange={(e) => handleInputChange('price_per_night', e.target.value)}
                        min="0"
                        step="0.01"
                        required={showOvernightPrice}
                        placeholder="Например, 5000"
                    />
                </FormGroup>
            )}

            {!building && <FormGroup>
                <Label>Вместимость (человек)</Label>
                <Input
                    type="number"
                    value={formData.capacity}
                    onChange={(e) => handleInputChange('capacity', e.target.value)}
                    min="1"
                    required
                    placeholder="Например, 6"
                />
                {formData.type === BuildingType.POOL && (
                    <small style={{ color: '#666', fontSize: '0.85rem' }}>
                        * Для бассейна определяет количество доступных мест
                    </small>
                )}
            </FormGroup>}

            <FormGroup>
                <Label>Позиция X (px)</Label>
                <Input
                    type="number"
                    value={formData.left_position}
                    onChange={(e) => handleInputChange('left_position', e.target.value)}
                    min="0"
                    required
                    placeholder="Отступ слева на карте"
                />
            </FormGroup>

            <FormGroup>
                <Label>Позиция Y (px)</Label>
                <Input
                    type="number"
                    value={formData.top_position}
                    onChange={(e) => handleInputChange('top_position', e.target.value)}
                    min="0"
                    required
                    placeholder="Отступ сверху на карте"
                />
            </FormGroup>

            <FormGroup>
                <Label>
                    <input
                        type="checkbox"
                        checked={formData.is_available}
                        onChange={(e) => handleInputChange('is_available', e.target.checked)}
                        style={{ cursor: "pointer" }}
                    />
                    <span>Доступно для бронирования</span>
                </Label>
            </FormGroup>

            <FormActions>
                <Button type="button" $variant="secondary" onClick={onCancel}>Отмена</Button>
                <Button type="submit" $variant="primary">{building ? 'Обновить' : 'Создать'}</Button>
            </FormActions>
        </Form>
    );
};

export default BuildingForm;
