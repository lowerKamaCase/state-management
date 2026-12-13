import { useMobxAction } from '../../../../shared/lib/mobx/useMobxAction';
import { useCarDataSource } from '../../../entities/car/model/dataSource';
import { catalogModel } from '../../../wrong-way-models';

export function useCreateCar() {
  const source = useCarDataSource();
  const mutation = useMobxAction(source.createCar, {
    onSuccess: () => {
      catalogModel.refreshRequested.set(
        catalogModel.refreshRequested.get() + 1,
      );
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
