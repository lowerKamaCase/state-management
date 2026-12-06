import { useMobxAction } from '../../../../shared/lib/mobx/useMobxAction';
import { useMvvmSource } from '../../../source-context';

export function useCreateCar({ onSuccess }: { onSuccess: () => void }) {
  const source = useMvvmSource();
  const mutation = useMobxAction(source.createCar, { onSuccess });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
