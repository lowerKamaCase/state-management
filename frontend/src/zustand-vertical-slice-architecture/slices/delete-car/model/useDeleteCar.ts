import { useZustandAction } from '../../../../shared/lib/zustand/useZustandAction';
import { useVerticalSliceDataSource } from '../../../common/data-source';

export function useDeleteCar({ onSuccess }: { onSuccess: () => void }) {
  const { deleteCar } = useVerticalSliceDataSource();
  const mutation = useZustandAction(deleteCar, { onSuccess });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
