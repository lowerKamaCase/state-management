import type { CarListItem } from '../../catalog/model/types/car-list-item';
import type { DddDataSource } from '../../data-source';
import type { CreateCarInput } from '../domain';
import { useUpdateCar } from '../update';
import { CarFormModal } from './CarFormModal';

interface CarEditorProps {
  car: CarListItem;
  onClose: () => void;
  onSaved: () => void | Promise<unknown>;
  updateCar: DddDataSource['updateCar'];
}

export function CarEditor({
  car,
  onClose,
  onSaved,
  updateCar,
}: CarEditorProps) {
  const update = useUpdateCar({
    onSuccess: onSaved,
    updateCar: updateCar,
  });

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
