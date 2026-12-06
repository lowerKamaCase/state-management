import { useXstateAction } from '../../../shared/lib/xstate/useXstateAction';
import { useCarsDataSource } from '../../dataSource';

export function useCreateCar({ onSuccess }: { onSuccess?: () => void } = {}) {
  const { source } = useCarsDataSource();
  const mutation = useXstateAction(source.createCar, { onSuccess });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
