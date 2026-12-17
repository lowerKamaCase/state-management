import type { PreparationTask } from './types/preparation-task';
import type { PreparationTaskStatus } from './types/preparation-task-status';

export interface TaskDataSource {
  mode: 'http' | 'indexeddb';
  listTasks: (carId: string) => Promise<readonly PreparationTask[]>;
  addTask: (carId: string, title: string) => Promise<PreparationTask>;
  setTaskStatus: (
    carId: string,
    taskId: string,
    status: PreparationTaskStatus,
  ) => Promise<PreparationTask>;
}
