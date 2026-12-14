import { useJotaiAction } from '../../../../shared/lib/jotai/useJotaiAction';
import type { CarDataSource } from '../../../entities/car/model/dataSource';

export function useCreateCar(
  args: { onSuccess: () => void } & { createCar: CarDataSource['createCar'] },
) {
  const createCar = args.createCar;
  const { onSuccess } = args;

  const mutation = useJotaiAction(createCar, { onSuccess });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
