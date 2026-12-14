import { useXstateAction } from '../../../../shared/lib/xstate/useXstateAction';
import type { CarDataSource } from '../../../entities/car/model/dataSource';
import { catalogModel } from '../../../wrong-way-models';

export function useCreateCar(args: { createCar: CarDataSource['createCar'] }) {
  const createCar = args.createCar;

  const mutation = useXstateAction(createCar, {
    onSuccess: () => {
      catalogModel.actor.send({ type: 'REFRESH' });
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
