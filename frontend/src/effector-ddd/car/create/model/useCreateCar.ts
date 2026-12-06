import { useEffectorAction } from '../../../../shared/lib/effector/useEffectorAction';
import { useDddSource } from '../../../source-context';

export function useCreateCar({
  onSuccess,
}: {
  onSuccess: () => void | Promise<unknown>;
}) {
  const source = useDddSource();
  const mutation = useEffectorAction(source.createCar, { onSuccess });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
