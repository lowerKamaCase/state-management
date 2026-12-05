import type { CreateCarInput } from '../common/car-domain';
import { CarFormModal } from '../common/car-form/CarFormModal';
import type { CarListItem } from '../slices/list-cars/model/types/car-list-item';
import { useUpdateCar } from '../slices/update-car';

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
