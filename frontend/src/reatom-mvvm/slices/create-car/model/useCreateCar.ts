import { useReatomAction } from '../../../../shared/lib/reatom/useReatomAction';
import { useMvvmSource } from '../../../source-context';

export function useCreateCar({ onSuccess }: { onSuccess: () => void }) {
  const source = useMvvmSource();
  const mutation = useReatomAction(source.createCar, { onSuccess });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
