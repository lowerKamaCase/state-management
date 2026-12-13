import type { DataSourceMode } from '../../../../../data-source-mode/DataSourceMode';
import { useReatomAction } from '../../../../../shared/lib/reatom/useReatomAction';
import { useReatomResource } from '../../../../../shared/lib/reatom/useReatomResource';
import type { ForPreparingCars } from '../../../../hexagon/application/ports';
import type { PreparationTask } from '../../../../hexagon/domain';

export function usePreparationTasks(
  listTasks: ForPreparingCars['listTasks'],
  source: DataSourceMode,
  carId: string,
) {
  const query = useReatomResource({
    key: ['reatom-hexagonal-architecture', 'preparation-tasks', source, carId],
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
  const mutation = useReatomAction(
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
  const mutation = useReatomAction(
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
