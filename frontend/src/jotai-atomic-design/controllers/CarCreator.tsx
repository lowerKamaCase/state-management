import { useMemo, useState, type FormEvent } from 'react';
import type { CarsDataSourceSelection } from '../dataSource';
import type { CarFormErrors } from '../model/car/types/car-form-errors';
import type { CarListItem } from '../model/car/types/car-list-item';
import type { CreateCarInput } from '../model/car/types/create-car-input';
import { useCreateCar } from '../model/car/useCreateCar';
import { CarForm } from '../organisms/CarForm';
import { readCarInput, validateCarInput } from './carFormUtils';
import { CarSourcePicker } from './CarSourcePicker';

interface CarCreatorProps {
  onClose: () => void;
  onSaved: () => void;
  createCar: CarsDataSourceSelection['source']['createCar'];
  listCars: CarsDataSourceSelection['source']['listCars'];
  mode: CarsDataSourceSelection['mode'];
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
  const [errors, setErrors] = useState<CarFormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const input = readCarInput(event.currentTarget);
    const nextErrors = validateCarInput(input);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }
    setSubmitError(null);
    try {
      await create.createCar(input);
      onClose();
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : 'Unable to create car',
      );
    }
  };
  const initialValues = useMemo(() => {
    return toCreateInput(selectedCar);
  }, [selectedCar]);
  return (
    <CarForm
      key={selectedCar?.id ?? 'blank'}
      title="Add car"
      submitLabel="Create"
      initialValues={initialValues}
      errors={errors}
      submitError={submitError}
      busy={create.isPending}
      onClose={onClose}
      onSubmit={submit}
    >
      <CarSourcePicker
        listCars={listCars}
        mode={mode}
        selectedCar={selectedCar}
        onSelect={(car) => {
          setSelectedCar(car);
          setErrors({});
          setSubmitError(null);
        }}
        disabled={create.isPending}
      />
    </CarForm>
  );
}
