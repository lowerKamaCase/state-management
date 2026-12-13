import { useXstateAction } from '../../../../../shared/lib/xstate/useXstateAction';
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
  const mutation = useXstateAction(
    (input: CreateCarInput) => {
      return createCar(input);
    },
    {
      onSuccess: () => {
        catalogModel.actor.send({ type: 'REFRESH' });
        onSuccess();
      },
    },
  );

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
