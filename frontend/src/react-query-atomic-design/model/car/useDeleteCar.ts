import { useMutation } from '@tanstack/react-query';
import { useCarsDataSource } from '../../dataSource';

export function useDeleteCar({ onSuccess }: { onSuccess: () => void }) {
  const { source } = useCarsDataSource();
  const mutation = useMutation({ mutationFn: source.deleteCar, onSuccess });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error?.message ?? null,
  };
}
