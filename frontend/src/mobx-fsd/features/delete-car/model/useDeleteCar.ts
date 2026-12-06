import { useMobxAction } from '../../../../shared/lib/mobx/useMobxAction';
import { useCarDataSource } from '../../../entities/car/model/dataSource';

export function useDeleteCar({ onSuccess }: { onSuccess: () => void }) {
  const source = useCarDataSource();
  const mutation = useMobxAction(source.deleteCar, { onSuccess });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
