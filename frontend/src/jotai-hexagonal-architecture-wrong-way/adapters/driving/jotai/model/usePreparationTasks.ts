import type { DataSourceMode } from '../../../../../data-source-mode/DataSourceMode';
import { useJotaiAction } from '../../../../../shared/lib/jotai/useJotaiAction';
import type { ForPreparingCars } from '../../../../hexagon/application/ports';
import type { PreparationTask } from '../../../../hexagon/domain';
import { catalogModel, taskModel } from '../../../../wrong-way-models';

export function usePreparationTasks(
  listTasks: ForPreparingCars['listTasks'],
  source: DataSourceMode,
  carId: string,
) {
  const query = taskModel.useResource({
    key: ['jotai-hexagonal-architecture', 'preparation-tasks', source, carId],
    load: () => {
      return listTasks(carId);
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
  addTask: ForPreparingCars['addTask'],
  carId: string,
  { onSuccess }: MutationOptions,
) {
  const mutation = useJotaiAction(
    (title: string) => {
      return addTask(carId, title);
    },
    {
      onSuccess: () => {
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
  toggleTaskStatus: ForPreparingCars['toggleTaskStatus'],
  { onSuccess }: MutationOptions,
) {
  const mutation = useJotaiAction(
    (task: PreparationTask) => {
      return toggleTaskStatus(task);
    },
    {
      onSuccess: () => {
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
    toggleTaskStatus: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
