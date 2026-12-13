import type { Car, UpdateCarInput } from '../../../car/domain';
import { request } from '../../../shared/request';

export function updateCar(id: string, input: UpdateCarInput): Promise<Car> {
  return request(`/cars/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(input),
  });
}
