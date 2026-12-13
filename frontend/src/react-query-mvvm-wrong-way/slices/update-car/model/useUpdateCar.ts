import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { UpdateCarInput } from '../../../common/car-domain';
import { useMvvmSource } from '../../../source-context';

export function useUpdateCar({ onSuccess }: { onSuccess: () => void }) {
  const source = useMvvmSource();
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return source.updateCar(id, input);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ['mvvm-wrong-way', 'cars', source.mode],
      });
      onSuccess();
    },
  });

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
