import { useMemo, useState } from 'react';
import type { DataSourceMode } from '../../../data-source-mode/DataSourceMode';
import type { CarRepository } from '../../application/ports/CarRepository';
import type { CarListItem, CreateCarInput } from '../../domain';
import { useCreateCar } from '../model/useCreateCar';
import { CarFormModal } from './CarFormModal';
import { CarSourcePicker } from './CarSourcePicker';

interface CarCreatorProps {
  source: DataSourceMode;
  listCars: CarRepository['list'];
  createCar: CarRepository['create'];
  onClose: () => void;
  onSaved: () => void;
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
  source,
  listCars,
  createCar,
  onClose,
  onSaved,
}: CarCreatorProps) {
  const [selectedCar, setSelectedCar] = useState<CarListItem | null>(null);
  const creation = useCreateCar({ createCar, onSuccess: onSaved });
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
        await creation.createCar(values);
      }}
      isSubmitting={creation.isPending}
    >
      <CarSourcePicker
        source={source}
        listCars={listCars}
        selectedCar={selectedCar}
        onSelect={setSelectedCar}
        disabled={creation.isPending}
      />
    </CarFormModal>
  );
}
