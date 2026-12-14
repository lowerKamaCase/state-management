import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { VerticalSliceDataSource } from '../../../common/data-source';

export function useDeleteCar(
  args: { onSuccess: () => void } & {
    deleteCar: VerticalSliceDataSource['deleteCar'];
    mode: VerticalSliceDataSource['mode'];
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
        queryKey: ['vertical-slice-wrong-way', 'cars', mode],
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
