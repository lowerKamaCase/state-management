import { useJotaiAction } from '../../../../shared/lib/jotai/useJotaiAction';
import type { UpdateCarInput } from '../../../entities/car';
import { useCarDataSource } from '../../../entities/car/model/dataSource';
import { catalogModel } from '../../../wrong-way-models';

export function useUpdateCar() {
  const source = useCarDataSource();
  const mutation = useJotaiAction(
    ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return source.updateCar(id, input);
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
