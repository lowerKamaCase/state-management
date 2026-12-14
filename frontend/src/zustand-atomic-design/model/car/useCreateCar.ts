import { useZustandAction } from '../../../shared/lib/zustand/useZustandAction';
import type { CarsDataSource } from '../../dataSource';

export function useCreateCar(
  args: { onSuccess?: () => void } & { createCar: CarsDataSource['createCar'] },
) {
  const createCar = args.createCar;
  const { onSuccess } = args;

  const mutation = useZustandAction(createCar, { onSuccess });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
