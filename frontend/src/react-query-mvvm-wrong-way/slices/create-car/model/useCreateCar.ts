import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useMvvmSource } from '../../../source-context';

export function useCreateCar({ onSuccess }: { onSuccess: () => void }) {
  const source = useMvvmSource();
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: source.createCar,
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ['mvvm-wrong-way', 'cars', source.mode],
      });
      onSuccess();
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
