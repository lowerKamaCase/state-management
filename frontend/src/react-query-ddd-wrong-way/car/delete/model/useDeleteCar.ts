import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { DddDataSource } from '../../../data-source';

export function useDeleteCar(
  args: { onSuccess: () => void } & {
    deleteCar: DddDataSource['deleteCar'];
    mode: DddDataSource['mode'];
  },
) {
  const deleteCar = args.deleteCar;
  const mode = args.mode;
  const { onSuccess } = args;

  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: deleteCar,
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ['ddd-wrong-way', 'cars', mode],
      });
      onSuccess();
    },
  });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error?.message ?? null,
  };
}
