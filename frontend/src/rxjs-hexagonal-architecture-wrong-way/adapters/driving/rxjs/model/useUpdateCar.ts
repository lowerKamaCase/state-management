import { useRxjsAction } from '../../../../../shared/lib/rxjs/useRxjsAction';
import type { ForEditingCars } from '../../../../hexagon/application/ports';
import type { UpdateCarInput } from '../../../../hexagon/domain';
import { catalogModel } from '../../../../wrong-way-models';

export function useUpdateCar({
  updateCar,
  onSuccess,
}: {
  updateCar: ForEditingCars['updateCar'];
  onSuccess: () => void;
}) {
  const mutation = useRxjsAction(
    ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return updateCar(id, input);
    },
    {
      onSuccess: () => {
        catalogModel.refreshRequested.next();
        onSuccess();
      },
    },
  );

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
