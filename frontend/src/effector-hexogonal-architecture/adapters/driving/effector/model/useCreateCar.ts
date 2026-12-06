import { useEffectorAction } from '../../../../../shared/lib/effector/useEffectorAction';
import type { ForEditingCars } from '../../../../hexagon/application/ports';
import type { CreateCarInput } from '../../../../hexagon/domain';

export function useCreateCar(
  editing: ForEditingCars,
  { onSuccess }: { onSuccess: () => void },
) {
  const mutation = useEffectorAction(
    (input: CreateCarInput) => {
      return editing.createCar(input);
    },
    { onSuccess },
  );

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
