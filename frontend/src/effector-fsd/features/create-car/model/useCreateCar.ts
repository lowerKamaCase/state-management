import { useEffectorAction } from '../../../../shared/lib/effector/useEffectorAction';
import type { CarDataSource } from '../../../entities/car/model/dataSource';

export function useCreateCar(
  args: { onSuccess: () => void } & { createCar: CarDataSource['createCar'] },
) {
  const createCar = args.createCar;
  const { onSuccess } = args;

  const mutation = useEffectorAction(createCar, { onSuccess });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
