import type { Car, CreateCarInput } from '../../../car/domain';
import { request } from '../../../shared/request';

export function createCar(input: CreateCarInput): Promise<Car> {
  return request('/cars', { method: 'POST', body: JSON.stringify(input) });
}
