import { useRxjsAction } from '../../../shared/lib/rxjs/useRxjsAction';
import type { CarsDataSource } from '../../dataSource';

export function useCreateCar(
  args: { onSuccess?: () => void } & { createCar: CarsDataSource['createCar'] },
) {
  const createCar = args.createCar;
  const { onSuccess } = args;

  const mutation = useRxjsAction(createCar, { onSuccess });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
