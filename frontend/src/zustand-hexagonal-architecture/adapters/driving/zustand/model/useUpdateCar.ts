import { useZustandAction } from '../../../../../shared/lib/zustand/useZustandAction';
import type { ForEditingCars } from '../../../../hexagon/application/ports';
import type { UpdateCarInput } from '../../../../hexagon/domain';

export function useUpdateCar({
  updateCar,
  onSuccess,
}: {
  updateCar: ForEditingCars['updateCar'];
  onSuccess: () => void;
}) {
  const mutation = useZustandAction(
    ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return updateCar(id, input);
    },
    { onSuccess },
  );

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
