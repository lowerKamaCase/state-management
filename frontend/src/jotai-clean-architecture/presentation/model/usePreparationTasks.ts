import type { DataSourceMode } from '../../../data-source-mode/DataSourceMode';
import { useJotaiAction } from '../../../shared/lib/jotai/useJotaiAction';
import { useJotaiResource } from '../../../shared/lib/jotai/useJotaiResource';
import type { PreparationTaskRepository } from '../../application/ports/PreparationTaskRepository';
import type { PreparationTaskStatus } from '../../domain';

export function usePreparationTasks(
  repository: PreparationTaskRepository,
  source: DataSourceMode,
  carId: string,
) {
  const query = useJotaiResource({
    key: ['jotai-clean-architecture', 'preparation-tasks', source, carId],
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
  const mutation = useJotaiAction(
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
  const mutation = useJotaiAction(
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
