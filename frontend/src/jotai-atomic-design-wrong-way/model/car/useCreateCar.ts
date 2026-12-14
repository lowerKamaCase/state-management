import { useJotaiAction } from '../../../shared/lib/jotai/useJotaiAction';
import type { CarsDataSource } from '../../dataSource';
import { catalogModel } from '../../wrong-way-models';

export function useCreateCar(
  args: { onSuccess?: () => void } & { createCar: CarsDataSource['createCar'] },
) {
  const createCar = args.createCar;
  const { onSuccess } = args;

  const mutation = useJotaiAction(createCar, {
    onSuccess: () => {
      catalogModel.store.set(catalogModel.refreshRequestedAtom, (value) => {
        return value + 1;
      });
      onSuccess?.();
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
