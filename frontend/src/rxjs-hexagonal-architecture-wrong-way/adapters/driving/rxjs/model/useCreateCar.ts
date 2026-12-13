import { useRxjsAction } from '../../../../../shared/lib/rxjs/useRxjsAction';
import type { ForEditingCars } from '../../../../hexagon/application/ports';
import type { CreateCarInput } from '../../../../hexagon/domain';
import { catalogModel } from '../../../../wrong-way-models';

export function useCreateCar({
  createCar,
  onSuccess,
}: {
  createCar: ForEditingCars['createCar'];
  onSuccess: () => void;
}) {
  const mutation = useRxjsAction(
    (input: CreateCarInput) => {
      return createCar(input);
    },
    {
      onSuccess: () => {
        catalogModel.refreshRequested.next();
        onSuccess();
      },
    },
  );

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
