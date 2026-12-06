import { useEffectorAction } from '../../../../shared/lib/effector/useEffectorAction';
import type { UpdateCarInput } from '../../../car/domain';
import { useDddSource } from '../../../source-context';

export function useUpdateCar({
  onSuccess,
}: {
  onSuccess: () => void | Promise<unknown>;
}) {
  const source = useDddSource();
  const mutation = useEffectorAction(
    ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return source.updateCar(id, input);
    },
    { onSuccess },
  );

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
