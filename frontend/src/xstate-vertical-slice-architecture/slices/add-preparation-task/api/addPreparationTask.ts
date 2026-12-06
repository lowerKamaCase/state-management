import { request } from '../../../common/http/request';
import type { PreparationTask } from '../../../common/preparation-task';

export function addPreparationTask(
  carId: string,
  title: string,
): Promise<PreparationTask> {
  return request(`/cars/${encodeURIComponent(carId)}/preparation-tasks`, {
    method: 'POST',
    body: JSON.stringify({ title }),
  });
}
