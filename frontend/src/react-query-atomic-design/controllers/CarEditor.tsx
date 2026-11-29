import { useState, type FormEvent } from 'react';
import type { BodyType } from '../model/car/types/body-type';
import type { Car } from '../model/car/types/car';
import type { CarFormErrors } from '../model/car/types/car-form-errors';
import type { CreateCarInput } from '../model/car/types/create-car-input';
import { useCreateCar } from '../model/car/useCreateCar';
import { useUpdateCar } from '../model/car/useUpdateCar';
import { CarForm } from '../organisms/CarForm';

interface CarEditorProps {
  mode: 'create' | 'edit';
  car?: Car;
  onClose: () => void;
  onSaved: () => void;
}

function readCarInput(form: HTMLFormElement): CreateCarInput {
  const data = new FormData(form);
  const get = (key: string) => {
    const value = data.get(key);
    return typeof value === 'string' ? value : '';
  };
  return {
    brand: get('brand').trim(),
    model: get('model').trim(),
    year: Number(get('year')),
    price: Number(get('price')),
    mileage: Number(get('mileage')),
    color: get('color').trim(),
    bodyType: get('bodyType') as BodyType,
  };
}

function validate(input: CreateCarInput): CarFormErrors {
  const errors: CarFormErrors = {};
  if (!input.brand) {
    errors.brand = 'Required';
  } else if (input.brand.length > 50) {
    errors.brand = 'Max 50 characters';
  }
  if (!input.model) {
    errors.model = 'Required';
  } else if (input.model.length > 50) {
    errors.model = 'Max 50 characters';
  }
  if (!input.color) {
    errors.color = 'Required';
  } else if (input.color.length > 30) {
    errors.color = 'Max 30 characters';
  }
  const maxYear = new Date().getFullYear() + 1;
  if (input.year < 1900 || input.year > maxYear) {
    errors.year = `Must be between 1900 and ${maxYear}`;
  }
  if (input.price < 0) {
    errors.price = 'Must be non-negative';
  }
  if (input.mileage < 0) {
    errors.mileage = 'Must be non-negative';
  }
  if (!input.bodyType) {
    errors.bodyType = 'Required';
  }
  return errors;
}

export function CarEditor({ mode, car, onClose, onSaved }: CarEditorProps) {
  const create = useCreateCar({ onSuccess: onSaved });
  const update = useUpdateCar({ onSuccess: onSaved });
  const [errors, setErrors] = useState<CarFormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const input = readCarInput(event.currentTarget);
    const nextErrors = validate(input);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }
    setSubmitError(null);
    try {
      if (mode === 'edit' && car) {
        await update.updateCar({ id: car.id, input });
      } else {
        await create.createCar(input);
      }
      onClose();
    } catch (error) {
      setSubmitError((error as Error).message);
    }
  };

  return (
    <CarForm
      mode={mode}
      initialValues={car}
      errors={errors}
      submitError={submitError}
      busy={create.isPending || update.isPending}
      onClose={onClose}
      onSubmit={submit}
    />
  );
}
