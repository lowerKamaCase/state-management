import { useMobxAction } from '../../../../shared/lib/mobx/useMobxAction';
import { useVerticalSliceDataSource } from '../../../common/data-source';

export function useDeleteCar({ onSuccess }: { onSuccess: () => void }) {
  const { deleteCar } = useVerticalSliceDataSource();
  const mutation = useMobxAction(deleteCar, { onSuccess });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
