import type { CarRepository } from '../../application/ports/CarRepository';
import type { Car, CreateCarInput } from '../../domain';
import { useUpdateCar } from '../model/useUpdateCar';
import { CarFormModal } from './CarFormModal';

interface CarEditorProps {
  car: Car;
  onClose: () => void;
  onSaved: () => void;
  updateCar: CarRepository['update'];
}

function toEditableValues(car: Car): CreateCarInput {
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

export function CarEditor({
  car,
  onClose,
  onSaved,
  updateCar,
}: CarEditorProps) {
  const update = useUpdateCar({ updateCar, onSuccess: onSaved });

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
