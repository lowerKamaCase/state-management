import { useJotaiAction } from '../../../../shared/lib/jotai/useJotaiAction';
import { useCarDataSource } from '../../../entities/car/model/dataSource';
import { catalogModel } from '../../../wrong-way-models';

export function useCreateCar() {
  const source = useCarDataSource();
  const mutation = useJotaiAction(source.createCar, {
    onSuccess: () => {
      catalogModel.store.set(catalogModel.refreshRequestedAtom, (value) => {
        return value + 1;
      });
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
