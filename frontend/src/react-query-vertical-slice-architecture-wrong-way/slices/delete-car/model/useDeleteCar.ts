import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useVerticalSliceDataSource } from '../../../common/data-source';

export function useDeleteCar({ onSuccess }: { onSuccess: () => void }) {
  const { deleteCar, mode } = useVerticalSliceDataSource();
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
