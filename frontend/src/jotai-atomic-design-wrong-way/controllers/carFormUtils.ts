import type { BodyType } from '../model/car/types/body-type';
import type { CarFormErrors } from '../model/car/types/car-form-errors';
import type { CreateCarInput } from '../model/car/types/create-car-input';

export function readCarInput(form: HTMLFormElement): CreateCarInput {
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

export function validateCarInput(input: CreateCarInput): CarFormErrors {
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
  if (
    !Number.isInteger(input.year) ||
    input.year < 1900 ||
    input.year > maxYear
  ) {
    errors.year = `Must be between 1900 and ${maxYear}`;
  }
  if (!Number.isFinite(input.price) || input.price < 0) {
    errors.price = 'Must be non-negative';
  }
  if (!Number.isInteger(input.mileage) || input.mileage < 0) {
    errors.mileage = 'Must be non-negative';
  }
  if (!input.bodyType) {
    errors.bodyType = 'Required';
  }
  return errors;
}
