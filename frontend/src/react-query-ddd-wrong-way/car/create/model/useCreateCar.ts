import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { DddDataSource } from '../../../data-source';

export function useCreateCar(
  args: {
    onSuccess: () => void | Promise<unknown>;
  } & { createCar: DddDataSource['createCar']; mode: DddDataSource['mode'] },
) {
  const createCar = args.createCar;
  const mode = args.mode;
  const { onSuccess } = args;

  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: createCar,
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ['ddd-wrong-way', 'cars', mode],
      });
      onSuccess();
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
