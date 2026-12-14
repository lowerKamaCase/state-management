import { useMemo, useState } from 'react';
import type { CreateCarInput } from '../common/car-domain';
import { CarFormModal } from '../common/car-form/CarFormModal';
import { CarSourcePicker } from '../common/car-form/CarSourcePicker';
import type { VerticalSliceDataSource } from '../common/data-source';
import { useCreateCar } from '../slices/create-car';
import type { CarListItem } from '../slices/list-cars/model/types/car-list-item';

interface CarCreatorProps {
  onClose: () => void;
  onSaved: () => void | Promise<unknown>;
  createCar: VerticalSliceDataSource['createCar'];
  listCars: VerticalSliceDataSource['listCars'];
  mode: VerticalSliceDataSource['mode'];
}

function toCreateInput(car: CarListItem | null): CreateCarInput | undefined {
  if (!car) {
    return undefined;
  }
  return {
    brand: car.brand,
    model: car.model,
    year: car.year,
    price: car.price,
    mileage: car.mileage,
    color: car.color,
    bodyType: car.bodyType,
  };
}

export function CarCreator({
  onClose,
  onSaved,
  createCar,
  listCars,
  mode,
}: CarCreatorProps) {
  const create = useCreateCar({
    onSuccess: onSaved,
    createCar: createCar,
  });
  const [selectedCar, setSelectedCar] = useState<CarListItem | null>(null);
  const initialValues = useMemo(() => {
    return toCreateInput(selectedCar);
  }, [selectedCar]);

  return (
    <CarFormModal
      key={selectedCar?.id ?? 'blank'}
      title="Add car"
      submitLabel="Create"
      initialValues={initialValues}
      onClose={onClose}
      onSubmit={async (values) => {
        await create.createCar(values);
      }}
      isSubmitting={create.isPending}
    >
      <CarSourcePicker
        listCars={listCars}
        mode={mode}
        selectedCar={selectedCar}
        onSelect={setSelectedCar}
        disabled={create.isPending}
      />
    </CarFormModal>
  );
}
