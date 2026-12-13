import { useZustandAction } from '../../../../../shared/lib/zustand/useZustandAction';
import type { ForEditingCars } from '../../../../hexagon/application/ports';
import type { CreateCarInput } from '../../../../hexagon/domain';
import { catalogModel } from '../../../../wrong-way-models';

export function useCreateCar({
  createCar,
}: {
  createCar: ForEditingCars['createCar'];
}) {
  const mutation = useZustandAction(
    (input: CreateCarInput) => {
      return createCar(input);
    },
    {
      onSuccess: () => {
        catalogModel.store.setState((state) => {
          return {
            refreshRequested: state.refreshRequested + 1,
          };
        });
      },
    },
  );

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
