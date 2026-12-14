import { useXstateAction } from '../../../../shared/lib/xstate/useXstateAction';
import type { DddDataSource } from '../../../data-source';
import { catalogModel } from '../../../wrong-way-models';

export function useCreateCar(args: { createCar: DddDataSource['createCar'] }) {
  const createCar = args.createCar;

  const mutation = useXstateAction(createCar, {
    onSuccess: () => {
      catalogModel.actor.send({ type: 'REFRESH' });
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
