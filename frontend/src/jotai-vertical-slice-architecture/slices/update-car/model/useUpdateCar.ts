import { useJotaiAction } from '../../../../shared/lib/jotai/useJotaiAction';
import type { UpdateCarInput } from '../../../common/car-domain';
import { useVerticalSliceDataSource } from '../../../common/data-source';

export function useUpdateCar({
  onSuccess,
}: {
  onSuccess: () => void | Promise<unknown>;
}) {
  const { updateCar } = useVerticalSliceDataSource();
  const mutation = useJotaiAction(
    ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return updateCar(id, input);
    },
    { onSuccess },
  );

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
