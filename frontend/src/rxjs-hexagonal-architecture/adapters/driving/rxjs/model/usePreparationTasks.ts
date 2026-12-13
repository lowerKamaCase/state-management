import type { DataSourceMode } from '../../../../../data-source-mode/DataSourceMode';
import { useRxjsAction } from '../../../../../shared/lib/rxjs/useRxjsAction';
import { useRxjsResource } from '../../../../../shared/lib/rxjs/useRxjsResource';
import type { ForPreparingCars } from '../../../../hexagon/application/ports';
import type { PreparationTask } from '../../../../hexagon/domain';

export function usePreparationTasks(
  listTasks: ForPreparingCars['listTasks'],
  source: DataSourceMode,
  carId: string,
) {
  const query = useRxjsResource({
    key: ['rxjs-hexagonal-architecture', 'preparation-tasks', source, carId],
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
  onSuccess: () => void;
}

export function useAddPreparationTask(
  addTask: ForPreparingCars['addTask'],
  carId: string,
  { onSuccess }: MutationOptions,
) {
  const mutation = useRxjsAction(
    (title: string) => {
      return addTask(carId, title);
    },
    { onSuccess },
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
  const mutation = useRxjsAction(
    (task: PreparationTask) => {
      return toggleTaskStatus(task);
    },
    { onSuccess },
  );

  return {
    toggleTaskStatus: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
