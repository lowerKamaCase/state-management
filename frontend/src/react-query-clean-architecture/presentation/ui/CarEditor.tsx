import type { CarRepository } from '../../application/ports/CarRepository';
import type { Car, CreateCarInput } from '../../domain';
import { useCreateCar } from '../model/useCreateCar';
import { useUpdateCar } from '../model/useUpdateCar';
import { CarFormModal } from './CarFormModal';

interface CarEditorProps {
  mode: 'create' | 'edit';
  car?: Car;
  onClose: () => void;
  onSaved: () => void;
  repository: CarRepository;
}

export function CarEditor({
  mode,
  car,
  onClose,
  onSaved,
  repository,
}: CarEditorProps) {
  const creation = useCreateCar(repository, { onSuccess: onSaved });
  const update = useUpdateCar(repository, { onSuccess: onSaved });

  const save = async (values: CreateCarInput) => {
    if (mode === 'edit' && car) {
      await update.updateCar({ id: car.id, input: values });
    } else {
      await creation.createCar(values);
    }
  };

  return (
    <CarFormModal
      mode={mode}
      initialValues={car}
      onClose={onClose}
      onSubmit={save}
      isSubmitting={creation.isPending || update.isPending}
    />
  );
}
