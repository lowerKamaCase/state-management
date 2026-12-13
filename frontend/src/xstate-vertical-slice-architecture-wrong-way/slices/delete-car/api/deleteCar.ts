import { request } from '../../../common/http/request';

export function deleteCar(id: string): Promise<void> {
  return request(`/cars/${id}`, { method: 'DELETE' });
}
