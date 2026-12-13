import type { DataSourceMode } from '../../../data-source-mode/DataSourceMode';
import { useJotaiAction } from '../../../shared/lib/jotai/useJotaiAction';
import { createStaticJotaiResource } from '../../../shared/lib/wrong-way/createStaticJotaiResource';
import type { PreparationTaskRepository } from '../../application/ports/PreparationTaskRepository';
import type { PreparationTaskStatus } from '../../domain';
import { catalogModel } from './useCarsList';

export const taskModel =
  createStaticJotaiResource<
    Awaited<ReturnType<PreparationTaskRepository['list']>>
  >();

export function usePreparationTasks(
  list: PreparationTaskRepository['list'],
  source: DataSourceMode,
  carId: string,
) {
  const query = taskModel.useResource({
    key: ['jotai-clean-architecture', 'preparation-tasks', source, carId],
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
  const mutation = useJotaiAction(
    (title: string) => {
      return add(carId, title);
    },
    {
      onSuccess: async () => {
        taskModel.store.set(taskModel.refreshRequestedAtom, (value) => {
          return value + 1;
        });
        catalogModel.store.set(catalogModel.refreshRequestedAtom, (value) => {
          return value + 1;
        });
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
  const mutation = useJotaiAction(
    ({ taskId, status }: { taskId: string; status: PreparationTaskStatus }) => {
      return setStatus(carId, taskId, status);
    },
    {
      onSuccess: async () => {
        taskModel.store.set(taskModel.refreshRequestedAtom, (value) => {
          return value + 1;
        });
        catalogModel.store.set(catalogModel.refreshRequestedAtom, (value) => {
          return value + 1;
        });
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
