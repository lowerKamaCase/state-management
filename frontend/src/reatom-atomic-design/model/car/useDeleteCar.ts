import { useReatomAction } from '../../../shared/lib/reatom/useReatomAction';
import type { CarsDataSource } from '../../dataSource';

export function useDeleteCar(
  args: { onSuccess: () => void } & { deleteCar: CarsDataSource['deleteCar'] },
) {
  const deleteCar = args.deleteCar;
  const { onSuccess } = args;

  const mutation = useReatomAction(deleteCar, { onSuccess });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
