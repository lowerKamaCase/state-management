import { useMutation } from '@tanstack/react-query';
import { useDddSource } from '../../../source-context';

export function useDeleteCar({ onSuccess }: { onSuccess: () => void }) {
  const source = useDddSource();
  const mutation = useMutation({ mutationFn: source.deleteCar, onSuccess });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error?.message ?? null,
  };
}
