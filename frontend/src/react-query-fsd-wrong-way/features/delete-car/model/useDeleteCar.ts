import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { CarDataSource } from '../../../entities/car/model/dataSource';

export function useDeleteCar(
  args: { onSuccess: () => void } & {
    deleteCar: CarDataSource['deleteCar'];
    mode: CarDataSource['mode'];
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
        queryKey: ['fsd-wrong-way', 'cars', mode],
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
