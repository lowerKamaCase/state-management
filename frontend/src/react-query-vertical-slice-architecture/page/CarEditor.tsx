import type { Car, CreateCarInput } from '../common/car-domain';
import { CarFormModal } from '../common/car-form/CarFormModal';
import { useCreateCar } from '../slices/create-car';
import { useUpdateCar } from '../slices/update-car';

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
