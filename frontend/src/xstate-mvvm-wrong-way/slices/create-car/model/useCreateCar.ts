import { useXstateAction } from '../../../../shared/lib/xstate/useXstateAction';
import { useMvvmSource } from '../../../source-context';
import { catalogModel } from '../../../wrong-way-models';

export function useCreateCar() {
  const source = useMvvmSource();
  const mutation = useXstateAction(source.createCar, {
    onSuccess: () => {
      catalogModel.actor.send({ type: 'REFRESH' });
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
