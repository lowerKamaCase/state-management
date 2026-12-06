import { request } from '../../../shared/request';
import type { PreparationTask } from '../../domain';

export function addPreparationTask(
  carId: string,
  title: string,
): Promise<PreparationTask> {
  return request(`/cars/${encodeURIComponent(carId)}/preparation-tasks`, {
    method: 'POST',
    body: JSON.stringify({ title }),
  });
}
