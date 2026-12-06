import { useRxjsAction } from '../../../shared/lib/rxjs/useRxjsAction';
import { useCarsDataSource } from '../../dataSource';

export function useCreateCar({ onSuccess }: { onSuccess?: () => void } = {}) {
  const { source } = useCarsDataSource();
  const mutation = useRxjsAction(source.createCar, { onSuccess });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
