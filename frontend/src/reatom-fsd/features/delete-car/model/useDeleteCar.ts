import { useReatomAction } from '../../../../shared/lib/reatom/useReatomAction';
import { useCarDataSource } from '../../../entities/car/model/dataSource';

export function useDeleteCar({ onSuccess }: { onSuccess: () => void }) {
  const source = useCarDataSource();
  const mutation = useReatomAction(source.deleteCar, { onSuccess });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
