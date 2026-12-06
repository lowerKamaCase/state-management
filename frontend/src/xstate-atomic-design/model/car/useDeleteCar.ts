import { useXstateAction } from '../../../shared/lib/xstate/useXstateAction';
import { useCarsDataSource } from '../../dataSource';

export function useDeleteCar({ onSuccess }: { onSuccess: () => void }) {
  const { source } = useCarsDataSource();
  const mutation = useXstateAction(source.deleteCar, { onSuccess });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
