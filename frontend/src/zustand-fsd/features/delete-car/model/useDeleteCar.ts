import { useZustandAction } from '../../../../shared/lib/zustand/useZustandAction';
import { useCarDataSource } from '../../../entities/car/model/dataSource';

export function useDeleteCar({ onSuccess }: { onSuccess: () => void }) {
  const source = useCarDataSource();
  const mutation = useZustandAction(source.deleteCar, { onSuccess });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
