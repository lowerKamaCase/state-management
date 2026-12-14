import { useXstateAction } from '../../../shared/lib/xstate/useXstateAction';
import type { CarsDataSource } from '../../dataSource';
import { catalogModel } from '../../wrong-way-models';

export function useCreateCar(
  args: { onSuccess?: () => void } & { createCar: CarsDataSource['createCar'] },
) {
  const createCar = args.createCar;
  const { onSuccess } = args;

  const mutation = useXstateAction(createCar, {
    onSuccess: () => {
      catalogModel.actor.send({ type: 'REFRESH' });
      onSuccess?.();
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
