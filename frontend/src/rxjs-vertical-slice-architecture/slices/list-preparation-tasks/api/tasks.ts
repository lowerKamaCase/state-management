import { request } from '../../../common/http/request';
import type { PreparationTask } from '../../../common/preparation-task/types/preparation-task';

function taskPath(carId: string) {
  return `/cars/${encodeURIComponent(carId)}/preparation-tasks`;
}

export function getPreparationTasks(
  carId: string,
): Promise<readonly PreparationTask[]> {
  return request(taskPath(carId));
}
