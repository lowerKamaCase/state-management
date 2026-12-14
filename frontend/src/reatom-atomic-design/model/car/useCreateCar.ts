import { useReatomAction } from '../../../shared/lib/reatom/useReatomAction';
import type { CarsDataSource } from '../../dataSource';

export function useCreateCar(
  args: { onSuccess?: () => void } & { createCar: CarsDataSource['createCar'] },
) {
  const createCar = args.createCar;
  const { onSuccess } = args;

  const mutation = useReatomAction(createCar, { onSuccess });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
