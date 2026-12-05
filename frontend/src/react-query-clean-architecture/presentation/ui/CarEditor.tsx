import type { CarRepository } from '../../application/ports/CarRepository';
import type { Car, CreateCarInput } from '../../domain';
import { useUpdateCar } from '../model/useUpdateCar';
import { CarFormModal } from './CarFormModal';

interface CarEditorProps {
  car: Car;
  onClose: () => void;
  onSaved: () => void;
  repository: CarRepository;
}

export function CarEditor({
  car,
  onClose,
  onSaved,
  repository,
}: CarEditorProps) {
  const update = useUpdateCar(repository, { onSuccess: onSaved });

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
