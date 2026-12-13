import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useDddSource } from '../../../source-context';

export function useCreateCar({
  onSuccess,
}: {
  onSuccess: () => void | Promise<unknown>;
}) {
  const source = useDddSource();
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: source.createCar,
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ['ddd-wrong-way', 'cars', source.mode],
      });
      onSuccess();
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
