import type { DataSourceMode } from '../../../data-source-mode/DataSourceMode';
import { useXstateAction } from '../../../shared/lib/xstate/useXstateAction';
import { useXstateResource } from '../../../shared/lib/xstate/useXstateResource';
import type { PreparationTaskRepository } from '../../application/ports/PreparationTaskRepository';
import type { PreparationTaskStatus } from '../../domain';

export function usePreparationTasks(
  list: PreparationTaskRepository['list'],
  source: DataSourceMode,
  carId: string,
) {
  const query = useXstateResource({
    key: ['xstate-clean-architecture', 'preparation-tasks', source, carId],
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
  onSuccess: () => void;
}

export function useAddPreparationTask(
  add: PreparationTaskRepository['add'],
  carId: string,
  { onSuccess }: MutationOptions,
) {
  const mutation = useXstateAction(
    (title: string) => {
      return add(carId, title);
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
  setStatus: PreparationTaskRepository['setStatus'],
  carId: string,
  { onSuccess }: MutationOptions,
) {
  const mutation = useXstateAction(
    ({ taskId, status }: { taskId: string; status: PreparationTaskStatus }) => {
      return setStatus(carId, taskId, status);
    },
    { onSuccess },
  );

  return {
    setStatus: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
