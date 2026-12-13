import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useDddSource } from '../../../source-context';

export function useAddPreparationTask({
  onSuccess,
}: {
  onSuccess: () => void;
}) {
  const source = useDddSource();
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: ({ carId, title }: { carId: string; title: string }) => {
      return source.addTask(carId, title);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ['ddd-wrong-way', 'preparation-tasks', source.mode],
      });
      void queryClient.invalidateQueries({
        queryKey: ['ddd-wrong-way', 'cars', source.mode],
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
