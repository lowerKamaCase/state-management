import { useEffectorAction } from '../../../../shared/lib/effector/useEffectorAction';
import { useVerticalSliceDataSource } from '../../../common/data-source';
import { catalogModel } from '../../../wrong-way-models';

export function useCreateCar() {
  const { createCar } = useVerticalSliceDataSource();
  const mutation = useEffectorAction(createCar, {
    onSuccess: () => {
      catalogModel.refreshRequested();
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
