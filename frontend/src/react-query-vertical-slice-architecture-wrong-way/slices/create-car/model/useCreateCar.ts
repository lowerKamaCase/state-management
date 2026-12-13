import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useVerticalSliceDataSource } from '../../../common/data-source';

export function useCreateCar() {
  const { createCar, mode } = useVerticalSliceDataSource();
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: createCar,
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ['vertical-slice-wrong-way', 'cars', mode],
      });
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
