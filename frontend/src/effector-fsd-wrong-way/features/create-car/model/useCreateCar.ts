import { useEffectorAction } from '../../../../shared/lib/effector/useEffectorAction';
import type { CarDataSource } from '../../../entities/car/model/dataSource';
import { catalogModel } from '../../../wrong-way-models';

export function useCreateCar(args: { createCar: CarDataSource['createCar'] }) {
  const createCar = args.createCar;

  const mutation = useEffectorAction(createCar, {
    onSuccess: () => {
      catalogModel.refreshRequested();
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
