import type { DataSourceMode } from '../../../../../data-source-mode/DataSourceMode';
import { useZustandAction } from '../../../../../shared/lib/zustand/useZustandAction';
import type { ForPreparingCars } from '../../../../hexagon/application/ports';
import type { PreparationTask } from '../../../../hexagon/domain';
import { catalogModel, taskModel } from '../../../../wrong-way-models';

export function usePreparationTasks(
  listTasks: ForPreparingCars['listTasks'],
  source: DataSourceMode,
  carId: string,
) {
  const query = taskModel.useResource({
    key: ['zustand-hexagonal-architecture', 'preparation-tasks', source, carId],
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
  const mutation = useZustandAction(
    (title: string) => {
      return addTask(carId, title);
    },
    {
      onSuccess: () => {
        taskModel.store.setState((state) => {
          return {
            refreshRequested: state.refreshRequested + 1,
          };
        });
        catalogModel.store.setState((state) => {
          return {
            refreshRequested: state.refreshRequested + 1,
          };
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
) {
  const mutation = useZustandAction(
    (task: PreparationTask) => {
      return toggleTaskStatus(task);
    },
    {
      onSuccess: () => {
        taskModel.store.setState((state) => {
          return {
            refreshRequested: state.refreshRequested + 1,
          };
        });
        catalogModel.store.setState((state) => {
          return {
            refreshRequested: state.refreshRequested + 1,
          };
        });
      },
    },
  );

  return {
    toggleTaskStatus: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
