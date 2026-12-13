import type { Car, UpdateCarInput } from '../../../common/car-domain';
import { request } from '../../../common/http/request';

export function updateCar(id: string, input: UpdateCarInput): Promise<Car> {
  return request(`/cars/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(input),
  });
}
