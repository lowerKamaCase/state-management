import { useReatomAction } from '../../../shared/lib/reatom/useReatomAction';
import { useCarsDataSource } from '../../dataSource';

export function useDeleteCar({ onSuccess }: { onSuccess: () => void }) {
  const { source } = useCarsDataSource();
  const mutation = useReatomAction(source.deleteCar, { onSuccess });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
