import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { UpdateCarInput } from '../../../common/car-domain';
import type { MvvmDataSource } from '../../../data-source';

export function useUpdateCar(
  args: { onSuccess: () => void } & {
    updateCar: MvvmDataSource['updateCar'];
    mode: MvvmDataSource['mode'];
  },
) {
  const updateCar = args.updateCar;
  const mode = args.mode;
  const { onSuccess } = args;

  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return updateCar(id, input);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ['mvvm-wrong-way', 'cars', mode],
      });
      onSuccess();
    },
  });

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
