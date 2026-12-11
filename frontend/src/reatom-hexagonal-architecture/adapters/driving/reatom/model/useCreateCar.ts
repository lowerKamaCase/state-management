import { useReatomAction } from '../../../../../shared/lib/reatom/useReatomAction';
import type { ForEditingCars } from '../../../../hexagon/application/ports';
import type { CreateCarInput } from '../../../../hexagon/domain';

export function useCreateCar(
  editing: ForEditingCars,
  { onSuccess }: { onSuccess: () => void },
) {
  const mutation = useReatomAction(
    (input: CreateCarInput) => {
      return editing.createCar(input);
    },
    { onSuccess },
  );

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
