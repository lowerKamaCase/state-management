import { createContext, useContext, type ReactNode } from 'react';
import type { PreparationTask } from './types/preparation-task';
import type { PreparationTaskStatus } from './types/preparation-task-status';

export interface TaskDataSource {
  mode: 'http' | 'indexeddb';
  listTasks(carId: string): Promise<PreparationTask[]>;
  addTask(carId: string, title: string): Promise<PreparationTask>;
  setTaskStatus(
    carId: string,
    taskId: string,
    status: PreparationTaskStatus,
  ): Promise<PreparationTask>;
}

const Context = createContext<TaskDataSource | null>(null);
export function TaskDataSourceProvider({
  source,
  children,
}: {
  source: TaskDataSource;
  children: ReactNode;
}) {
  return <Context.Provider value={source}>{children}</Context.Provider>;
}
export function useTaskDataSource(): TaskDataSource {
  const source = useContext(Context);
  if (!source) {
    throw new Error('TaskDataSourceProvider is missing');
  }
  return source;
}
