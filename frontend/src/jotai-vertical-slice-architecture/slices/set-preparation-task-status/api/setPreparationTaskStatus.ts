import { request } from '../../../common/http/request';
import type {
  PreparationTask,
  PreparationTaskStatus,
} from '../../../common/preparation-task';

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
