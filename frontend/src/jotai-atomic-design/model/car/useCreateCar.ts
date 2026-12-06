import { useJotaiAction } from '../../../shared/lib/jotai/useJotaiAction';
import { useCarsDataSource } from '../../dataSource';

export function useCreateCar({ onSuccess }: { onSuccess?: () => void } = {}) {
  const { source } = useCarsDataSource();
  const mutation = useJotaiAction(source.createCar, { onSuccess });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
