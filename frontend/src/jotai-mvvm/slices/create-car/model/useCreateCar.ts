import { useJotaiAction } from '../../../../shared/lib/jotai/useJotaiAction';
import { useMvvmSource } from '../../../source-context';

export function useCreateCar({ onSuccess }: { onSuccess: () => void }) {
  const source = useMvvmSource();
  const mutation = useJotaiAction(source.createCar, { onSuccess });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
