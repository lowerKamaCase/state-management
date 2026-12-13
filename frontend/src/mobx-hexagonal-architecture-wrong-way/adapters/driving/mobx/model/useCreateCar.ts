import { useMobxAction } from '../../../../../shared/lib/mobx/useMobxAction';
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
  const mutation = useMobxAction(
    (input: CreateCarInput) => {
      return createCar(input);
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

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
