import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { DataSourceMode } from '../../../data-source-mode/DataSourceMode';
import type { PreparationTaskRepository } from '../../application/ports/PreparationTaskRepository';
import type { PreparationTaskStatus } from '../../domain';

export function usePreparationTasks(
  list: PreparationTaskRepository['list'],
  source: DataSourceMode,
  carId: string,
) {
  const query = useQuery({
    queryKey: [
      'clean-architecture-wrong-way',
      'preparation-tasks',
      source,
      carId,
    ],
    queryFn: () => {
      return list(carId);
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
  onSuccess?: () => void;
}

export function useAddPreparationTask(
  add: PreparationTaskRepository['add'],
  carId: string,
  { onSuccess }: MutationOptions,
) {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (title: string) => {
      return add(carId, title);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ['clean-architecture-wrong-way', 'preparation-tasks'],
      });
      void queryClient.invalidateQueries({
        queryKey: ['clean-architecture-wrong-way', 'cars'],
      });
      onSuccess?.();
    },
  });

  return {
    addTask: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error?.message ?? null,
  };
}

export function useSetPreparationTaskStatus(
  setStatus: PreparationTaskRepository['setStatus'],
  carId: string,
) {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: ({
      taskId,
      status,
    }: {
      taskId: string;
      status: PreparationTaskStatus;
    }) => {
      return setStatus(carId, taskId, status);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ['clean-architecture-wrong-way', 'preparation-tasks'],
      });
      void queryClient.invalidateQueries({
        queryKey: ['clean-architecture-wrong-way', 'cars'],
      });
    },
  });

  return {
    setStatus: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error?.message ?? null,
  };
}
