import { useRxjsAction } from '../../../../shared/lib/rxjs/useRxjsAction';
import { useDddSource } from '../../../source-context';

export function useDeleteCar({ onSuccess }: { onSuccess: () => void }) {
  const source = useDddSource();
  const mutation = useRxjsAction(source.deleteCar, { onSuccess });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
