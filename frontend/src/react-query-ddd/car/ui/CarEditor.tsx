import { useCreateCar } from '../create';
import type { Car, CreateCarInput } from '../domain';
import { useUpdateCar } from '../update';
import { CarFormModal } from './CarFormModal';

interface CarEditorProps {
  mode: 'create' | 'edit';
  car?: Car;
  onClose: () => void;
  onSaved: () => void;
}

export function CarEditor({ mode, car, onClose, onSaved }: CarEditorProps) {
  const create = useCreateCar({ onSuccess: onSaved });
  const update = useUpdateCar({ onSuccess: onSaved });

  const save = async (values: CreateCarInput) => {
    if (mode === 'edit' && car) {
      await update.updateCar({ id: car.id, input: values });
    } else {
      await create.createCar(values);
    }
  };

  return (
    <CarFormModal
      mode={mode}
      initialValues={car}
      onClose={onClose}
      onSubmit={save}
      isSubmitting={create.isPending || update.isPending}
    />
  );
}
