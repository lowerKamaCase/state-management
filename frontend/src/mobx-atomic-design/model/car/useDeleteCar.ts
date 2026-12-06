import { useMobxAction } from '../../../shared/lib/mobx/useMobxAction';
import { useCarsDataSource } from '../../dataSource';

export function useDeleteCar({ onSuccess }: { onSuccess: () => void }) {
  const { source } = useCarsDataSource();
  const mutation = useMobxAction(source.deleteCar, { onSuccess });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
