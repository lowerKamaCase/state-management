import { useReatomAction } from '../../../../shared/lib/reatom/useReatomAction';
import type { UpdateCarInput } from '../../../car/domain';
import { useDddSource } from '../../../source-context';

export function useUpdateCar({
  onSuccess,
}: {
  onSuccess: () => void | Promise<unknown>;
}) {
  const source = useDddSource();
  const mutation = useReatomAction(
    ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return source.updateCar(id, input);
    },
    { onSuccess },
  );

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
