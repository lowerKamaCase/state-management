import { useRxjsAction } from '../../../../shared/lib/rxjs/useRxjsAction';
import type { CarDataSource } from '../../../entities/car/model/dataSource';
import { catalogModel } from '../../../wrong-way-models';

export function useCreateCar(args: { createCar: CarDataSource['createCar'] }) {
  const createCar = args.createCar;

  const mutation = useRxjsAction(createCar, {
    onSuccess: () => {
      catalogModel.refreshRequested.next();
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
