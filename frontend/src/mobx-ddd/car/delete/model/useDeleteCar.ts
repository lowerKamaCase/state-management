import { useMobxAction } from '../../../../shared/lib/mobx/useMobxAction';
import { useDddSource } from '../../../source-context';

export function useDeleteCar({ onSuccess }: { onSuccess: () => void }) {
  const source = useDddSource();
  const mutation = useMobxAction(source.deleteCar, { onSuccess });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
