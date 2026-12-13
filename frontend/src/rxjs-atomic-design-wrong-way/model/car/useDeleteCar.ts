import { useRxjsAction } from '../../../shared/lib/rxjs/useRxjsAction';
import { useCarsDataSource } from '../../dataSource';
import { catalogModel } from '../../wrong-way-models';

export function useDeleteCar({ onSuccess }: { onSuccess?: () => void } = {}) {
  const { source } = useCarsDataSource();
  const mutation = useRxjsAction(source.deleteCar, {
    onSuccess: () => {
      catalogModel.refreshRequested.next();
      onSuccess?.();
    },
  });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
