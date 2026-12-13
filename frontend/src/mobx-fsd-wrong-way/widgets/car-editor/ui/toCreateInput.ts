import type { Car, CreateCarInput } from '../../../entities/car';

export function toCreateInput(car: Car | null): CreateCarInput | undefined {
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
