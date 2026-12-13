import { useMobxAction } from '../../../../../shared/lib/mobx/useMobxAction';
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
  const mutation = useMobxAction(
    ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return updateCar(id, input);
    },
    {
      onSuccess: () => {
        catalogModel.refreshRequested.set(
          catalogModel.refreshRequested.get() + 1,
        );
        onSuccess();
      },
    },
  );

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
