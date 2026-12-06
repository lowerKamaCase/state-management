import { useReatomAction } from '../../../../shared/lib/reatom/useReatomAction';
import { useMvvmSource } from '../../../source-context';

export function useDeleteCar({ onSuccess }: { onSuccess: () => void }) {
  const source = useMvvmSource();
  const mutation = useReatomAction(source.deleteCar, { onSuccess });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
