import type { CreateCarInput } from '../common/car-domain';
import { CarFormModal } from '../common/car-form/CarFormModal';
import type { VerticalSliceDataSource } from '../common/data-source';
import type { CarListItem } from '../slices/list-cars/model/types/car-list-item';
import { useUpdateCar } from '../slices/update-car';

interface CarEditorProps {
  car: CarListItem;
  onClose: () => void;
  updateCar: VerticalSliceDataSource['updateCar'];
  mode: VerticalSliceDataSource['mode'];
}

export function CarEditor({ car, onClose, updateCar, mode }: CarEditorProps) {
  const update = useUpdateCar({
    updateCar: updateCar,
    mode: mode,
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
