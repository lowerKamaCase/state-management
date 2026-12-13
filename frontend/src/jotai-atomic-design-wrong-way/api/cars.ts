import type { Car } from '../model/car/types/car';
import type { CarsQueryParams } from '../model/car/types/cars-query-params';
import type { CreateCarInput } from '../model/car/types/create-car-input';
import type { PaginatedCars } from '../model/car/types/paginated-cars';
import type { UpdateCarInput } from '../model/car/types/update-car-input';
import { request } from './request';

export function getCars(params: CarsQueryParams): Promise<PaginatedCars> {
  const query = new URLSearchParams();
  const { filters, ...listOptions } = params;
  Object.entries({ ...filters, ...listOptions }).forEach(([key, value]) => {
    if (value !== undefined && value !== '') {
      query.set(key, String(value));
    }
  });
  return request(`/cars?${query}`);
}

export function createCar(input: CreateCarInput): Promise<Car> {
  return request('/cars', { method: 'POST', body: JSON.stringify(input) });
}

export function updateCar(id: string, input: UpdateCarInput): Promise<Car> {
  return request(`/cars/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    body: JSON.stringify(input),
  });
}

export function deleteCar(id: string): Promise<void> {
  return request(`/cars/${encodeURIComponent(id)}`, { method: 'DELETE' });
}
