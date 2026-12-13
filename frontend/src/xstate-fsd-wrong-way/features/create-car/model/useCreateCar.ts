import { useXstateAction } from '../../../../shared/lib/xstate/useXstateAction';
import { useCarDataSource } from '../../../entities/car/model/dataSource';
import { catalogModel } from '../../../wrong-way-models';

export function useCreateCar() {
  const source = useCarDataSource();
  const mutation = useXstateAction(source.createCar, {
    onSuccess: () => {
      catalogModel.actor.send({ type: 'REFRESH' });
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
