import type { DataSourceMode } from '../../../../../data-source-mode/DataSourceMode';
import { useRxjsAction } from '../../../../../shared/lib/rxjs/useRxjsAction';
import { useRxjsResource } from '../../../../../shared/lib/rxjs/useRxjsResource';
import type { ForPreparingCars } from '../../../../hexagon/application/ports';
import type { PreparationTask } from '../../../../hexagon/domain';

export function usePreparationTasks(
  preparing: ForPreparingCars,
  source: DataSourceMode,
  carId: string,
) {
  const query = useRxjsResource({
    key: ['rxjs-hexogonal-architecture', 'preparation-tasks', source, carId],
    load: () => {
      return preparing.listTasks(carId);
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
  preparing: ForPreparingCars,
  carId: string,
  { onSuccess }: MutationOptions,
) {
  const mutation = useRxjsAction(
    (title: string) => {
      return preparing.addTask(carId, title);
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
  preparing: ForPreparingCars,
  { onSuccess }: MutationOptions,
) {
  const mutation = useRxjsAction(
    (task: PreparationTask) => {
      return preparing.toggleTaskStatus(task);
    },
    { onSuccess },
  );

  return {
    toggleTaskStatus: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
