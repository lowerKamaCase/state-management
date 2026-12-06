import { useZustandAction } from '../../../../shared/lib/zustand/useZustandAction';
import { useMvvmSource } from '../../../source-context';

export function useDeleteCar({ onSuccess }: { onSuccess: () => void }) {
  const source = useMvvmSource();
  const mutation = useZustandAction(source.deleteCar, { onSuccess });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
