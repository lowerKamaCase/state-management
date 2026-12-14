import { useMobxAction } from '../../../shared/lib/mobx/useMobxAction';
import type { CarsDataSource } from '../../dataSource';
import { catalogModel } from '../../wrong-way-models';

export function useCreateCar(
  args: { onSuccess?: () => void } & { createCar: CarsDataSource['createCar'] },
) {
  const createCar = args.createCar;
  const { onSuccess } = args;

  const mutation = useMobxAction(createCar, {
    onSuccess: () => {
      catalogModel.refreshRequested.set(
        catalogModel.refreshRequested.get() + 1,
      );
      onSuccess?.();
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
