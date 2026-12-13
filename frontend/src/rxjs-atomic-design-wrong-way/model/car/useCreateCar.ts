import { useRxjsAction } from '../../../shared/lib/rxjs/useRxjsAction';
import { useCarsDataSource } from '../../dataSource';
import { catalogModel } from '../../wrong-way-models';

export function useCreateCar({ onSuccess }: { onSuccess?: () => void } = {}) {
  const { source } = useCarsDataSource();
  const mutation = useRxjsAction(source.createCar, {
    onSuccess: () => {
      catalogModel.refreshRequested.next();
      onSuccess?.();
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
