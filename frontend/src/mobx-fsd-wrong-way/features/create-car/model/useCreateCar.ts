import { useMobxAction } from '../../../../shared/lib/mobx/useMobxAction';
import type { CarDataSource } from '../../../entities/car/model/dataSource';
import { catalogModel } from '../../../wrong-way-models';

export function useCreateCar(args: { createCar: CarDataSource['createCar'] }) {
  const createCar = args.createCar;

  const mutation = useMobxAction(createCar, {
    onSuccess: () => {
      catalogModel.refreshRequested.set(
        catalogModel.refreshRequested.get() + 1,
      );
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
