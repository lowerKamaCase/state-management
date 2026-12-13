import { useXstateAction } from '../../../shared/lib/xstate/useXstateAction';
import { useCarsDataSource } from '../../dataSource';
import { catalogModel } from '../../wrong-way-models';
import type { UpdateCarInput } from './types/update-car-input';

export function useUpdateCar({ onSuccess }: { onSuccess?: () => void } = {}) {
  const { source } = useCarsDataSource();
  const mutation = useXstateAction(
    ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return source.updateCar(id, input);
    },
    {
      onSuccess: () => {
        catalogModel.actor.send({ type: 'REFRESH' });
        onSuccess?.();
      },
    },
  );

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
