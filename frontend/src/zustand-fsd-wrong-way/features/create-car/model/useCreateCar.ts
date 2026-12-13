import { useZustandAction } from '../../../../shared/lib/zustand/useZustandAction';
import { useCarDataSource } from '../../../entities/car/model/dataSource';
import { catalogModel } from '../../../wrong-way-models';

export function useCreateCar() {
  const source = useCarDataSource();
  const mutation = useZustandAction(source.createCar, {
    onSuccess: () => {
      catalogModel.store.setState((state) => {
        return { refreshRequested: state.refreshRequested + 1 };
      });
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
