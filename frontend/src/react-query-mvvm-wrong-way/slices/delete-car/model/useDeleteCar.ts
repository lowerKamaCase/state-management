import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useMvvmSource } from '../../../source-context';

export function useDeleteCar({ onSuccess }: { onSuccess: () => void }) {
  const source = useMvvmSource();
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: source.deleteCar,
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ['mvvm-wrong-way', 'cars', source.mode],
      });
      onSuccess();
    },
  });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error?.message ?? null,
  };
}
