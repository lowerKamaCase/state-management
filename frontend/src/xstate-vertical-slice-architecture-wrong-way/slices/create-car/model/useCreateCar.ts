import { useXstateAction } from '../../../../shared/lib/xstate/useXstateAction';
import { useVerticalSliceDataSource } from '../../../common/data-source';
import { catalogModel } from '../../../wrong-way-models';

export function useCreateCar() {
  const { createCar } = useVerticalSliceDataSource();
  const mutation = useXstateAction(createCar, {
    onSuccess: () => {
      catalogModel.actor.send({ type: 'REFRESH' });
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
