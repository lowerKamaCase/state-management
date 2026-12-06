import { useEffectorAction } from '../../../shared/lib/effector/useEffectorAction';
import { useCarsDataSource } from '../../dataSource';

export function useCreateCar({ onSuccess }: { onSuccess?: () => void } = {}) {
  const { source } = useCarsDataSource();
  const mutation = useEffectorAction(source.createCar, { onSuccess });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
