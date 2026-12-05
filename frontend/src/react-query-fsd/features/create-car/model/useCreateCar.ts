import { useMutation } from '@tanstack/react-query';
import { useCarDataSource } from '../../../entities/car/model/dataSource';

export function useCreateCar({ onSuccess }: { onSuccess: () => void }) {
  const source = useCarDataSource();
  const mutation = useMutation({ mutationFn: source.createCar, onSuccess });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
