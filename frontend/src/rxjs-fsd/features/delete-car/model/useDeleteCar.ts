import { useRxjsAction } from '../../../../shared/lib/rxjs/useRxjsAction';
import { useCarDataSource } from '../../../entities/car/model/dataSource';

export function useDeleteCar({ onSuccess }: { onSuccess: () => void }) {
  const source = useCarDataSource();
  const mutation = useRxjsAction(source.deleteCar, { onSuccess });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
