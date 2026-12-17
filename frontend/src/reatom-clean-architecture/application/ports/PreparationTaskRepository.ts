import type { PreparationTask, PreparationTaskStatus } from '../../domain';

export interface PreparationTaskRepository {
  list: (carId: string) => Promise<readonly PreparationTask[]>;
  add: (carId: string, title: string) => Promise<PreparationTask>;
  setStatus: (
    carId: string,
    taskId: string,
    status: PreparationTaskStatus,
  ) => Promise<PreparationTask>;
}
