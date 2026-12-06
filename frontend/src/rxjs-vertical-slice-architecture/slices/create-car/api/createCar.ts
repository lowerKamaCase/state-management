import type { Car, CreateCarInput } from '../../../common/car-domain';
import { request } from '../../../common/http/request';

export function createCar(input: CreateCarInput): Promise<Car> {
  return request('/cars', { method: 'POST', body: JSON.stringify(input) });
}
