import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { UpdateCarInput } from '../../../car/domain';
import type { DddDataSource } from '../../../data-source';

export function useUpdateCar(
  args: {
    onSuccess: () => void | Promise<unknown>;
  } & { updateCar: DddDataSource['updateCar']; mode: DddDataSource['mode'] },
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
        queryKey: ['ddd-wrong-way', 'cars', mode],
      });
      onSuccess();
    },
  });

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
