import { useXstateAction } from '../../../../shared/lib/xstate/useXstateAction';
import type { UpdateCarInput } from '../../../car/domain';
import { useDddSource } from '../../../source-context';
import { catalogModel } from '../../../wrong-way-models';

export function useUpdateCar() {
  const source = useDddSource();
  const mutation = useXstateAction(
    ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return source.updateCar(id, input);
    },
    {
      onSuccess: () => {
        catalogModel.actor.send({ type: 'REFRESH' });
      },
    },
  );

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
