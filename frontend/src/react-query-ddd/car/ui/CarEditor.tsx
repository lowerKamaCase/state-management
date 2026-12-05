import type { CarListItem } from '../../catalog/model/types/car-list-item';
import type { CreateCarInput } from '../domain';
import { useUpdateCar } from '../update';
import { CarFormModal } from './CarFormModal';

interface CarEditorProps {
  car: CarListItem;
  onClose: () => void;
  onSaved: () => void | Promise<unknown>;
}

export function CarEditor({ car, onClose, onSaved }: CarEditorProps) {
  const update = useUpdateCar({ onSuccess: onSaved });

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
