import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { TaskDataSource } from '../../../entities/preparation-task/model/dataSource';

export function useAddPreparationTask(
  args: {
    onSuccess: () => void;
  } & { addTask: TaskDataSource['addTask']; mode: TaskDataSource['mode'] },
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
        queryKey: ['fsd-wrong-way', 'preparation-tasks', mode],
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
