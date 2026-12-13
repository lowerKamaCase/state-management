import type { CarRepository } from '../../application/ports/CarRepository';
import type { Car, CreateCarInput } from '../../domain';
import { useUpdateCar } from '../model/useUpdateCar';
import { CarFormModal } from './CarFormModal';

interface CarEditorProps {
  car: Car;
  onClose: () => void;
  updateCar: CarRepository['update'];
}

export function CarEditor({ car, onClose, updateCar }: CarEditorProps) {
  const update = useUpdateCar({ updateCar });

  const save = async (values: CreateCarInput) => {
    await update.updateCar({ id: car.id, input: values });
  };

  return (
    <CarFormModal
      title="Edit car"
      submitLabel="Save"
      initialValues={car}
      onClose={onClose}
      onSubmit={save}
      isSubmitting={update.isPending}
    />
  );
}
