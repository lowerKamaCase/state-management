import { useXstateAction } from '../../../../shared/lib/xstate/useXstateAction';
import type { UpdateCarInput } from '../../../common/car-domain';
import { useVerticalSliceDataSource } from '../../../common/data-source';
import { catalogModel } from '../../../wrong-way-models';

export function useUpdateCar() {
  const { updateCar } = useVerticalSliceDataSource();
  const mutation = useXstateAction(
    ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return updateCar(id, input);
    },
    {
      onSuccess: () => {
        catalogModel.actor.send({ type: 'REFRESH' });
      },
    },
  );

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
