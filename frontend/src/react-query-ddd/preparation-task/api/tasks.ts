import { request } from '../../shared/request';
import type { PreparationTask } from '../domain/types/preparation-task';

function taskPath(carId: string) {
  return `/cars/${encodeURIComponent(carId)}/preparation-tasks`;
}

export function getPreparationTasks(
  carId: string,
): Promise<readonly PreparationTask[]> {
  return request(taskPath(carId));
}
