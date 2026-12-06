import { useZustandAction } from '../../../../shared/lib/zustand/useZustandAction';
import { useDddSource } from '../../../source-context';

export function useCreateCar({
  onSuccess,
}: {
  onSuccess: () => void | Promise<unknown>;
}) {
  const source = useDddSource();
  const mutation = useZustandAction(source.createCar, { onSuccess });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
