import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { CarsDataSource } from '../../dataSource';

export function useDeleteCar(
  args: { onSuccess?: () => void } & {
    deleteCar: CarsDataSource['deleteCar'];
    mode: 'http' | 'indexeddb';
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
        queryKey: ['atomic-design-wrong-way', 'cars', mode],
      });
      onSuccess?.();
    },
  });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error?.message ?? null,
  };
}
