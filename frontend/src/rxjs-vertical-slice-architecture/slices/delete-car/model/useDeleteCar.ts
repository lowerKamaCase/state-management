import { useRxjsAction } from '../../../../shared/lib/rxjs/useRxjsAction';
import { useVerticalSliceDataSource } from '../../../common/data-source';

export function useDeleteCar({ onSuccess }: { onSuccess: () => void }) {
  const { deleteCar } = useVerticalSliceDataSource();
  const mutation = useRxjsAction(deleteCar, { onSuccess });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
