import { useMobxAction } from '../../../../../shared/lib/mobx/useMobxAction';
import type { ForEditingCars } from '../../../../hexagon/application/ports';
import type { UpdateCarInput } from '../../../../hexagon/domain';

export function useUpdateCar(
  editing: ForEditingCars,
  { onSuccess }: { onSuccess: () => void },
) {
  const mutation = useMobxAction(
    ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return editing.updateCar(id, input);
    },
    { onSuccess },
  );

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
