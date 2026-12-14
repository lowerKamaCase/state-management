import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { DddDataSource } from '../../../data-source';

export function useAddPreparationTask(
  args: {
    onSuccess: () => void;
  } & { addTask: DddDataSource['addTask']; mode: DddDataSource['mode'] },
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
        queryKey: ['ddd-wrong-way', 'preparation-tasks', mode],
      });
      void queryClient.invalidateQueries({
        queryKey: ['ddd-wrong-way', 'cars', mode],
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
