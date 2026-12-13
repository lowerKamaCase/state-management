import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useCarsDataSource } from '../../dataSource';

export function useAddPreparationTask({
  onSuccess,
}: { onSuccess?: () => void } = {}) {
  const { source, mode } = useCarsDataSource();
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: ({ carId, title }: { carId: string; title: string }) => {
      return source.addTask(carId, title);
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
