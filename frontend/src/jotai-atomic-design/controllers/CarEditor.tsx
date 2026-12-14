import { useMemo, useState, type FormEvent } from 'react';
import type { CarsDataSourceSelection } from '../dataSource';
import type { Car } from '../model/car/types/car';
import type { CarFormErrors } from '../model/car/types/car-form-errors';
import { useUpdateCar } from '../model/car/useUpdateCar';
import { CarForm } from '../organisms/CarForm';
import { readCarInput, validateCarInput } from './carFormUtils';

interface CarEditorProps {
  car: Car;
  onClose: () => void;
  onSaved: () => void;
  updateCar: CarsDataSourceSelection['source']['updateCar'];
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
      await update.updateCar({ id: car.id, input });
      onClose();
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : 'Unable to update car',
      );
    }
  };
  const initialValues = useMemo(() => {
    return {
      brand: car.brand,
      model: car.model,
      year: car.year,
      price: car.price,
      mileage: car.mileage,
      color: car.color,
      bodyType: car.bodyType,
    };
  }, [car]);
  return (
    <CarForm
      title="Edit car"
      submitLabel="Save"
      initialValues={initialValues}
      errors={errors}
      submitError={submitError}
      busy={update.isPending}
      onClose={onClose}
      onSubmit={submit}
    />
  );
}
