import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { MvvmDataSource } from '../../../data-source';

export function useCreateCar(
  args: { onSuccess: () => void } & {
    createCar: MvvmDataSource['createCar'];
    mode: MvvmDataSource['mode'];
  },
) {
  const createCar = args.createCar;
  const mode = args.mode;
  const { onSuccess } = args;

  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: createCar,
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ['mvvm-wrong-way', 'cars', mode],
      });
      onSuccess();
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
