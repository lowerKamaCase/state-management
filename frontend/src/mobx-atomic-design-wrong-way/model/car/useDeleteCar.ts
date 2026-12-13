import { useMobxAction } from '../../../shared/lib/mobx/useMobxAction';
import { useCarsDataSource } from '../../dataSource';
import { catalogModel } from '../../wrong-way-models';

export function useDeleteCar({ onSuccess }: { onSuccess?: () => void } = {}) {
  const { source } = useCarsDataSource();
  const mutation = useMobxAction(source.deleteCar, {
    onSuccess: () => {
      catalogModel.refreshRequested.set(
        catalogModel.refreshRequested.get() + 1,
      );
      onSuccess?.();
    },
  });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
