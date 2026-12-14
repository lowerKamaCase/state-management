import { useJotaiAction } from '../../../shared/lib/jotai/useJotaiAction';
import type { CarsDataSource } from '../../dataSource';
import { catalogModel } from '../../wrong-way-models';
import type { UpdateCarInput } from './types/update-car-input';

export function useUpdateCar(
  args: { onSuccess?: () => void } & { updateCar: CarsDataSource['updateCar'] },
) {
  const updateCar = args.updateCar;
  const { onSuccess } = args;

  const mutation = useJotaiAction(
    ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return updateCar(id, input);
    },
    {
      onSuccess: () => {
        catalogModel.store.set(catalogModel.refreshRequestedAtom, (value) => {
          return value + 1;
        });
        onSuccess?.();
      },
    },
  );

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
