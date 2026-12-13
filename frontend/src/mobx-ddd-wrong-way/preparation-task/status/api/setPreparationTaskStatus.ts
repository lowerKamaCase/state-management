import { request } from '../../../shared/request';
import type { PreparationTask, PreparationTaskStatus } from '../../domain';

export function setPreparationTaskStatus(
  carId: string,
  taskId: string,
  status: PreparationTaskStatus,
): Promise<PreparationTask> {
  return request(
    `/cars/${encodeURIComponent(carId)}/preparation-tasks/${encodeURIComponent(taskId)}`,
    { method: 'PATCH', body: JSON.stringify({ status }) },
  );
}
