import type { CreateCarInput } from '../common/car-domain';
import { CarFormModal } from '../common/car-form/CarFormModal';
import type { VerticalSliceDataSource } from '../common/data-source';
import type { CarListItem } from '../slices/list-cars/model/types/car-list-item';
import { useUpdateCar } from '../slices/update-car';

interface CarEditorProps {
  car: CarListItem;
  onClose: () => void;
  onSaved: () => void | Promise<unknown>;
  updateCar: VerticalSliceDataSource['updateCar'];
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
  const initialValues: CreateCarInput = {
    brand: car.brand,
    model: car.model,
    year: car.year,
    price: car.price,
    mileage: car.mileage,
    color: car.color,
    bodyType: car.bodyType,
  };

  const save = async (values: CreateCarInput) => {
    await update.updateCar({ id: car.id, input: values });
  };

  return (
    <CarFormModal
      title="Edit car"
      submitLabel="Save"
      initialValues={initialValues}
      onClose={onClose}
      onSubmit={save}
      isSubmitting={update.isPending}
    />
  );
}
