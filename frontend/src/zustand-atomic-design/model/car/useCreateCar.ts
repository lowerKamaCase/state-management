import { useZustandAction } from '../../../shared/lib/zustand/useZustandAction';
import { useCarsDataSource } from '../../dataSource';

export function useCreateCar({ onSuccess }: { onSuccess?: () => void } = {}) {
  const { source } = useCarsDataSource();
  const mutation = useZustandAction(source.createCar, { onSuccess });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
