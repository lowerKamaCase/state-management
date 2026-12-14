import type { CarListItem } from '../../catalog/model/types/car-list-item';
import type { DddDataSource } from '../../data-source';
import type { CreateCarInput } from '../domain';
import { useUpdateCar } from '../update';
import { CarFormModal } from './CarFormModal';

interface CarEditorProps {
  car: CarListItem;
  onClose: () => void;
  updateCar: DddDataSource['updateCar'];
}

function toEditableValues(car: CarListItem): CreateCarInput {
  return {
    brand: car.brand,
    model: car.model,
    year: car.year,
    price: car.price,
    mileage: car.mileage,
    color: car.color,
    bodyType: car.bodyType,
  };
}

export function CarEditor({ car, onClose, updateCar }: CarEditorProps) {
  const update = useUpdateCar({ updateCar: updateCar });

  const save = async (values: CreateCarInput) => {
    await update.updateCar({ id: car.id, input: values });
  };

  return (
    <CarFormModal
      title="Edit car"
      submitLabel="Save"
      initialValues={toEditableValues(car)}
      onClose={onClose}
      onSubmit={save}
      isSubmitting={update.isPending}
    />
  );
}
