import { useMutation } from '@tanstack/react-query';
import type { UpdateCarInput } from '../../../common/car-domain';
import { updateCar } from '../api/updateCar';

export function useUpdateCar({
  onSuccess,
}: {
  onSuccess: () => void | Promise<unknown>;
}) {
  const mutation = useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return updateCar(id, input);
    },
    onSuccess,
  });

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
