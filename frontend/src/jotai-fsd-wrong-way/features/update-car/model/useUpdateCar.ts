import { useJotaiAction } from '../../../../shared/lib/jotai/useJotaiAction';
import type { UpdateCarInput } from '../../../entities/car';
import type { CarDataSource } from '../../../entities/car/model/dataSource';
import { catalogModel } from '../../../wrong-way-models';

export function useUpdateCar(args: { updateCar: CarDataSource['updateCar'] }) {
  const updateCar = args.updateCar;

  const mutation = useJotaiAction(
    ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return updateCar(id, input);
    },
    {
      onSuccess: () => {
        catalogModel.store.set(catalogModel.refreshRequestedAtom, (value) => {
          return value + 1;
        });
      },
    },
  );

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
