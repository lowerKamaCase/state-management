import type { DataSourceMode } from '../../../data-source-mode/DataSourceMode';
import { useXstateAction } from '../../../shared/lib/xstate/useXstateAction';
import { useXstateResource } from '../../../shared/lib/xstate/useXstateResource';
import type { PreparationTaskRepository } from '../../application/ports/PreparationTaskRepository';
import type { PreparationTaskStatus } from '../../domain';

export function usePreparationTasks(
  repository: PreparationTaskRepository,
  source: DataSourceMode,
  carId: string,
) {
  const query = useXstateResource({
    key: ['xstate-clean-architecture', 'preparation-tasks', source, carId],
    load: () => {
      return repository.list(carId);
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
  repository: PreparationTaskRepository,
  carId: string,
  { onSuccess }: MutationOptions,
) {
  const mutation = useXstateAction(
    (title: string) => {
      return repository.add(carId, title);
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
  repository: PreparationTaskRepository,
  carId: string,
  { onSuccess }: MutationOptions,
) {
  const mutation = useXstateAction(
    ({ taskId, status }: { taskId: string; status: PreparationTaskStatus }) => {
      return repository.setStatus(carId, taskId, status);
    },
    { onSuccess },
  );

  return {
    setStatus: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
