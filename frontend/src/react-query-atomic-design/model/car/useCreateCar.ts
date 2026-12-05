import { useMutation } from '@tanstack/react-query';
import { useCarsDataSource } from '../../dataSource';

export function useCreateCar({ onSuccess }: { onSuccess?: () => void } = {}) {
  const { source } = useCarsDataSource();
  const mutation = useMutation({ mutationFn: source.createCar, onSuccess });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
