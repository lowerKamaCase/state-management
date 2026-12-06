import { useJotaiAction } from '../../../../../shared/lib/jotai/useJotaiAction';
import type { ForEditingCars } from '../../../../hexagon/application/ports';
import type { UpdateCarInput } from '../../../../hexagon/domain';

export function useUpdateCar(
  editing: ForEditingCars,
  { onSuccess }: { onSuccess: () => void },
) {
  const mutation = useJotaiAction(
    ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return editing.updateCar(id, input);
    },
    { onSuccess },
  );

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
