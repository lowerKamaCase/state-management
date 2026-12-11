import type { ForEditingCars } from '../../../../hexagon/application/ports';
import type { Car, CreateCarInput } from '../../../../hexagon/domain';
import { useUpdateCar } from '../model/useUpdateCar';
import { CarFormModal } from './CarFormModal';

interface CarEditorProps {
  car: Car;
  onClose: () => void;
  onSaved: () => void;
  editing: ForEditingCars;
}

export function CarEditor({ car, onClose, onSaved, editing }: CarEditorProps) {
  const update = useUpdateCar(editing, { onSuccess: onSaved });

  const save = async (values: CreateCarInput) => {
    await update.updateCar({ id: car.id, input: values });
  };

  return (
    <CarFormModal
      title="Edit car"
      submitLabel="Save"
      initialValues={editing.createDraftFrom(car)}
      onClose={onClose}
      onSubmit={save}
      isSubmitting={update.isPending}
    />
  );
}
