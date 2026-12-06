import type { DataSourceMode } from '../../../../../data-source-mode/DataSourceMode';
import { useXstateAction } from '../../../../../shared/lib/xstate/useXstateAction';
import { useXstateResource } from '../../../../../shared/lib/xstate/useXstateResource';
import type { ForPreparingCars } from '../../../../hexagon/application/ports';
import type { PreparationTask } from '../../../../hexagon/domain';

export function usePreparationTasks(
  preparing: ForPreparingCars,
  source: DataSourceMode,
  carId: string,
) {
  const query = useXstateResource({
    key: ['xstate-hexogonal-architecture', 'preparation-tasks', source, carId],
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
  const mutation = useXstateAction(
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
  const mutation = useXstateAction(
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
