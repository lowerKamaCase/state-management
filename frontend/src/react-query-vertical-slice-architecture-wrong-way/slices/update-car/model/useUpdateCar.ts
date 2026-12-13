import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { UpdateCarInput } from '../../../common/car-domain';
import { useVerticalSliceDataSource } from '../../../common/data-source';

export function useUpdateCar() {
  const { updateCar, mode } = useVerticalSliceDataSource();
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return updateCar(id, input);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ['vertical-slice-wrong-way', 'cars', mode],
      });
    },
  });

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
