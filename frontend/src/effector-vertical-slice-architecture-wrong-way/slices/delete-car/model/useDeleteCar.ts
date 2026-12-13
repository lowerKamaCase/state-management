import { useEffectorAction } from '../../../../shared/lib/effector/useEffectorAction';
import { useVerticalSliceDataSource } from '../../../common/data-source';
import { catalogModel } from '../../../wrong-way-models';

export function useDeleteCar({ onSuccess }: { onSuccess: () => void }) {
  const { deleteCar } = useVerticalSliceDataSource();
  const mutation = useEffectorAction(deleteCar, {
    onSuccess: () => {
      catalogModel.refreshRequested();
      onSuccess();
    },
  });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
