import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { UpdateCarInput } from '../../../common/car-domain';
import type { VerticalSliceDataSource } from '../../../common/data-source';

export function useUpdateCar(args: {
  updateCar: VerticalSliceDataSource['updateCar'];
  mode: VerticalSliceDataSource['mode'];
}) {
  const updateCar = args.updateCar;
  const mode = args.mode;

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
