import { request } from '../../../shared/request';

export function deleteCar(id: string): Promise<void> {
  return request(`/cars/${id}`, { method: 'DELETE' });
}
