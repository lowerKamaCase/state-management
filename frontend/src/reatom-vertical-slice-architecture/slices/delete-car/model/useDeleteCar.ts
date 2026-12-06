import { useReatomAction } from '../../../../shared/lib/reatom/useReatomAction';
import { useVerticalSliceDataSource } from '../../../common/data-source';

export function useDeleteCar({ onSuccess }: { onSuccess: () => void }) {
  const { deleteCar } = useVerticalSliceDataSource();
  const mutation = useReatomAction(deleteCar, { onSuccess });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
