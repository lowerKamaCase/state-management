import { useXstateAction } from '../../../shared/lib/xstate/useXstateAction';
import { useCarsDataSource } from '../../dataSource';
import { catalogModel } from '../../wrong-way-models';

export function useCreateCar({ onSuccess }: { onSuccess?: () => void } = {}) {
  const { source } = useCarsDataSource();
  const mutation = useXstateAction(source.createCar, {
    onSuccess: () => {
      catalogModel.actor.send({ type: 'REFRESH' });
      onSuccess?.();
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
