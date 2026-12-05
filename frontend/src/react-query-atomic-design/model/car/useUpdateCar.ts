import { useMutation } from '@tanstack/react-query';
import { updateCar } from '../../api/cars';
import type { UpdateCarInput } from './types/update-car-input';

export function useUpdateCar({ onSuccess }: { onSuccess?: () => void } = {}) {
  const mutation = useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return updateCar(id, input);
    },
    onSuccess,
  });

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
