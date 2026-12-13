import { useMobxAction } from '../../../../shared/lib/mobx/useMobxAction';
import { useVerticalSliceDataSource } from '../../../common/data-source';
import { catalogModel } from '../../../wrong-way-models';

export function useCreateCar() {
  const { createCar } = useVerticalSliceDataSource();
  const mutation = useMobxAction(createCar, {
    onSuccess: () => {
      catalogModel.refreshRequested.set(
        catalogModel.refreshRequested.get() + 1,
      );
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
