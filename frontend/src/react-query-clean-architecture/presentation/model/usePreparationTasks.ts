import { useMutation, useQuery } from '@tanstack/react-query';
import type { DataSourceMode } from '../../../data-source-mode/DataSourceMode';
import type { PreparationTaskRepository } from '../../application/ports/PreparationTaskRepository';
import type { PreparationTaskStatus } from '../../domain';

export function usePreparationTasks(
  repository: PreparationTaskRepository,
  source: DataSourceMode,
  carId: string,
) {
  const query = useQuery({
    queryKey: ['clean-architecture', 'preparation-tasks', source, carId],
    queryFn: () => {
      return repository.list(carId);
    },
  });

  return {
    tasks: query.data ?? [],
    isLoading: query.isLoading,
    error: query.error?.message ?? null,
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
  const mutation = useMutation({
    mutationFn: (title: string) => {
      return repository.add(carId, title);
    },
    onSuccess,
  });

  return {
    addTask: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error?.message ?? null,
  };
}

export function useSetPreparationTaskStatus(
  repository: PreparationTaskRepository,
  carId: string,
  { onSuccess }: MutationOptions,
) {
  const mutation = useMutation({
    mutationFn: ({
      taskId,
      status,
    }: {
      taskId: string;
      status: PreparationTaskStatus;
    }) => {
      return repository.setStatus(carId, taskId, status);
    },
    onSuccess,
  });

  return {
    setStatus: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error?.message ?? null,
  };
}
