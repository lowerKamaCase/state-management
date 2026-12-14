import { useReatomAction } from '../../../../shared/lib/reatom/useReatomAction';
import type { DddDataSource } from '../../../data-source';

export function useDeleteCar(
  args: { onSuccess: () => void } & { deleteCar: DddDataSource['deleteCar'] },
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
