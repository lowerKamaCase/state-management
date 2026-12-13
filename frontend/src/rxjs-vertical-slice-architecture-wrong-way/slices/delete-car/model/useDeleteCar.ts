import { useRxjsAction } from '../../../../shared/lib/rxjs/useRxjsAction';
import { useVerticalSliceDataSource } from '../../../common/data-source';
import { catalogModel } from '../../../wrong-way-models';

export function useDeleteCar({ onSuccess }: { onSuccess: () => void }) {
  const { deleteCar } = useVerticalSliceDataSource();
  const mutation = useRxjsAction(deleteCar, {
    onSuccess: () => {
      catalogModel.refreshRequested.next();
      onSuccess();
    },
  });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
