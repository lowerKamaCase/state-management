import { useRxjsAction } from '../../../../shared/lib/rxjs/useRxjsAction';
import { useMvvmSource } from '../../../source-context';

export function useCreateCar({ onSuccess }: { onSuccess: () => void }) {
  const source = useMvvmSource();
  const mutation = useRxjsAction(source.createCar, { onSuccess });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
