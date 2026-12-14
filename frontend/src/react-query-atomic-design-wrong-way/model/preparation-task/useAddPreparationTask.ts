import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { CarsDataSource } from '../../dataSource';

export function useAddPreparationTask(
  args: { onSuccess?: () => void } & {
    addTask: CarsDataSource['addTask'];
    mode: 'http' | 'indexeddb';
  },
) {
  const addTask = args.addTask;
  const mode = args.mode;
  const { onSuccess } = args;

  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: ({ carId, title }: { carId: string; title: string }) => {
      return addTask(carId, title);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ['atomic-design-wrong-way', 'preparation-tasks', mode],
      });
      void queryClient.invalidateQueries({
        queryKey: ['atomic-design-wrong-way', 'cars', mode],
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
