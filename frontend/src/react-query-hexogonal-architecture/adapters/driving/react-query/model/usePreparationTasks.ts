import { useMutation, useQuery } from '@tanstack/react-query';
import type { DataSourceMode } from '../../../../../data-source-mode/DataSourceMode';
import type { ForPreparingCars } from '../../../../hexagon/application/ports';
import type { PreparationTask } from '../../../../hexagon/domain';

export function usePreparationTasks(
  preparing: ForPreparingCars,
  source: DataSourceMode,
  carId: string,
) {
  const query = useQuery({
    queryKey: ['hexogonal-architecture', 'preparation-tasks', source, carId],
    queryFn: () => {
      return preparing.listTasks(carId);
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
  preparing: ForPreparingCars,
  carId: string,
  { onSuccess }: MutationOptions,
) {
  const mutation = useMutation({
    mutationFn: (title: string) => {
      return preparing.addTask(carId, title);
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
  preparing: ForPreparingCars,
  { onSuccess }: MutationOptions,
) {
  const mutation = useMutation({
    mutationFn: (task: PreparationTask) => {
      return preparing.toggleTaskStatus(task);
    },
    onSuccess,
  });

  return {
    toggleTaskStatus: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error?.message ?? null,
  };
}
