import type { PreparationTaskStatus } from './preparation-task-status';

export interface PreparationTask {
  readonly id: string;
  readonly carId: string;
  readonly title: string;
  readonly status: PreparationTaskStatus;
  readonly createdAt: string;
  readonly updatedAt: string;
}
