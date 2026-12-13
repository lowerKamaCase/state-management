import { useXstateAction } from '../../../../shared/lib/xstate/useXstateAction';
import { useDddSource } from '../../../source-context';
import { catalogModel } from '../../../wrong-way-models';

export function useCreateCar() {
  const source = useDddSource();
  const mutation = useXstateAction(source.createCar, {
    onSuccess: () => {
      catalogModel.actor.send({ type: 'REFRESH' });
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
