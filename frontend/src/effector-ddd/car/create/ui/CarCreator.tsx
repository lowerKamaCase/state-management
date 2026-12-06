import { useMemo, useState } from 'react';
import type { CarListItem } from '../../../catalog/model/types/car-list-item';
import type { CreateCarInput } from '../../domain';
import { CarFormModal } from '../../ui/CarFormModal';
import { useCreateCar } from '../model/useCreateCar';
import { CarSourcePicker } from './CarSourcePicker';

interface CarCreatorProps {
  onClose: () => void;
  onSaved: () => void | Promise<unknown>;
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

export function CarCreator({ onClose, onSaved }: CarCreatorProps) {
  const create = useCreateCar({ onSuccess: onSaved });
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
        selectedCar={selectedCar}
        onSelect={setSelectedCar}
        disabled={create.isPending}
      />
    </CarFormModal>
  );
}
