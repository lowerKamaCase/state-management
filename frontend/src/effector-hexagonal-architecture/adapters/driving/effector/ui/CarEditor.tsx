import type { ForEditingCars } from '../../../../hexagon/application/ports';
import type { Car, CreateCarInput } from '../../../../hexagon/domain';
import { useUpdateCar } from '../model/useUpdateCar';
import { CarFormModal } from './CarFormModal';

interface CarEditorProps {
  car: Car;
  onClose: () => void;
  onSaved: () => void;
  updateCar: ForEditingCars['updateCar'];
  createDraftFrom: ForEditingCars['createDraftFrom'];
}

export function CarEditor({
  car,
  onClose,
  onSaved,
  updateCar,
  createDraftFrom,
}: CarEditorProps) {
  const update = useUpdateCar({ updateCar, onSuccess: onSaved });

  const save = async (values: CreateCarInput) => {
    await update.updateCar({ id: car.id, input: values });
  };

  return (
    <CarFormModal
      title="Edit car"
      submitLabel="Save"
      initialValues={createDraftFrom(car)}
      onClose={onClose}
      onSubmit={save}
      isSubmitting={update.isPending}
    />
  );
}
