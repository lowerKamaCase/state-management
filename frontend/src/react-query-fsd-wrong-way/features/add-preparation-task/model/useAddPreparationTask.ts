import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTaskDataSource } from '../../../entities/preparation-task/model/dataSource';

export function useAddPreparationTask({
  onSuccess,
}: {
  onSuccess: () => void;
}) {
  const source = useTaskDataSource();
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: ({ carId, title }: { carId: string; title: string }) => {
      return source.addTask(carId, title);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ['fsd-wrong-way', 'preparation-tasks', source.mode],
      });
      void queryClient.invalidateQueries({
        queryKey: ['fsd-wrong-way', 'cars'],
      });
      onSuccess();
    },
  });

  return {
    addTask: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error?.message ?? null,
  };
}
