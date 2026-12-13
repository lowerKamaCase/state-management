import { useJotaiAction } from '../../../../shared/lib/jotai/useJotaiAction';
import { useVerticalSliceDataSource } from '../../../common/data-source';
import { catalogModel } from '../../../wrong-way-models';

export function useCreateCar() {
  const { createCar } = useVerticalSliceDataSource();
  const mutation = useJotaiAction(createCar, {
    onSuccess: () => {
      catalogModel.store.set(catalogModel.refreshRequestedAtom, (value) => {
        return value + 1;
      });
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
