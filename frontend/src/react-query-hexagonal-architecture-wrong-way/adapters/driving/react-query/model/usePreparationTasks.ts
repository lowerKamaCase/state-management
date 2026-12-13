import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { DataSourceMode } from '../../../../../data-source-mode/DataSourceMode';
import type { ForPreparingCars } from '../../../../hexagon/application/ports';
import type { PreparationTask } from '../../../../hexagon/domain';

export function usePreparationTasks(
  listTasks: ForPreparingCars['listTasks'],
  source: DataSourceMode,
  carId: string,
) {
  const query = useQuery({
    queryKey: [
      'hexagonal-architecture-wrong-way',
      'preparation-tasks',
      source,
      carId,
    ],
    queryFn: () => {
      return listTasks(carId);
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
  addTask: ForPreparingCars['addTask'],
  carId: string,
  { onSuccess }: MutationOptions,
) {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (title: string) => {
      return addTask(carId, title);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ['hexagonal-architecture-wrong-way', 'preparation-tasks'],
      });
      void queryClient.invalidateQueries({
        queryKey: ['hexagonal-architecture-wrong-way', 'cars'],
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
  toggleTaskStatus: ForPreparingCars['toggleTaskStatus'],
) {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (task: PreparationTask) => {
      return toggleTaskStatus(task);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ['hexagonal-architecture-wrong-way', 'preparation-tasks'],
      });
      void queryClient.invalidateQueries({
        queryKey: ['hexagonal-architecture-wrong-way', 'cars'],
      });
    },
  });

  return {
    toggleTaskStatus: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error?.message ?? null,
  };
}
