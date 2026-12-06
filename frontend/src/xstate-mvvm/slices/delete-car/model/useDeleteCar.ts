import { useXstateAction } from '../../../../shared/lib/xstate/useXstateAction';
import { useMvvmSource } from '../../../source-context';

export function useDeleteCar({ onSuccess }: { onSuccess: () => void }) {
  const source = useMvvmSource();
  const mutation = useXstateAction(source.deleteCar, { onSuccess });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
