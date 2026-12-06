import type { DataSourceMode } from '../../../../../data-source-mode/DataSourceMode';
import { useZustandAction } from '../../../../../shared/lib/zustand/useZustandAction';
import { useZustandResource } from '../../../../../shared/lib/zustand/useZustandResource';
import type { ForPreparingCars } from '../../../../hexagon/application/ports';
import type { PreparationTask } from '../../../../hexagon/domain';

export function usePreparationTasks(
  preparing: ForPreparingCars,
  source: DataSourceMode,
  carId: string,
) {
  const query = useZustandResource({
    key: ['zustand-hexogonal-architecture', 'preparation-tasks', source, carId],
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
  const mutation = useZustandAction(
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
  const mutation = useZustandAction(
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
