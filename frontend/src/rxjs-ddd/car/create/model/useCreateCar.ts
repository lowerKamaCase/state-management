import { useRxjsAction } from '../../../../shared/lib/rxjs/useRxjsAction';
import { useDddSource } from '../../../source-context';

export function useCreateCar({
  onSuccess,
}: {
  onSuccess: () => void | Promise<unknown>;
}) {
  const source = useDddSource();
  const mutation = useRxjsAction(source.createCar, { onSuccess });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
