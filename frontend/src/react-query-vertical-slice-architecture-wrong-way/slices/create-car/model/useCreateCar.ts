import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { VerticalSliceDataSource } from '../../../common/data-source';

export function useCreateCar(args: {
  createCar: VerticalSliceDataSource['createCar'];
  mode: VerticalSliceDataSource['mode'];
}) {
  const createCar = args.createCar;
  const mode = args.mode;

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
