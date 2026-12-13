import type { DataSourceMode } from '../../../data-source-mode/DataSourceMode';
import { useRxjsAction } from '../../../shared/lib/rxjs/useRxjsAction';
import { createStaticRxjsResource } from '../../../shared/lib/wrong-way/createStaticRxjsResource';
import type { PreparationTaskRepository } from '../../application/ports/PreparationTaskRepository';
import type { PreparationTaskStatus } from '../../domain';
import { catalogModel } from './useCarsList';

export const taskModel =
  createStaticRxjsResource<
    Awaited<ReturnType<PreparationTaskRepository['list']>>
  >();

export function usePreparationTasks(
  list: PreparationTaskRepository['list'],
  source: DataSourceMode,
  carId: string,
) {
  const query = taskModel.useResource({
    key: ['rxjs-clean-architecture', 'preparation-tasks', source, carId],
    load: () => {
      return list(carId);
    },
  });

  return {
    tasks: query.data ?? [],
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  };
}

interface MutationOptions {
  onSuccess?: () => void;
}

export function useAddPreparationTask(
  add: PreparationTaskRepository['add'],
  carId: string,
  { onSuccess }: MutationOptions,
) {
  const mutation = useRxjsAction(
    (title: string) => {
      return add(carId, title);
    },
    {
      onSuccess: async () => {
        taskModel.refreshRequested.next();
        catalogModel.refreshRequested.next();
        onSuccess?.();
      },
    },
  );

  return {
    addTask: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}

export function useSetPreparationTaskStatus(
  setStatus: PreparationTaskRepository['setStatus'],
  carId: string,
  { onSuccess }: MutationOptions,
) {
  const mutation = useRxjsAction(
    ({ taskId, status }: { taskId: string; status: PreparationTaskStatus }) => {
      return setStatus(carId, taskId, status);
    },
    {
      onSuccess: async () => {
        taskModel.refreshRequested.next();
        catalogModel.refreshRequested.next();
        onSuccess?.();
      },
    },
  );

  return {
    setStatus: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
