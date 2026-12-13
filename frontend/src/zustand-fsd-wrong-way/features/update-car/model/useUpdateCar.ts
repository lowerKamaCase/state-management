import { useZustandAction } from '../../../../shared/lib/zustand/useZustandAction';
import type { UpdateCarInput } from '../../../entities/car';
import { useCarDataSource } from '../../../entities/car/model/dataSource';
import { catalogModel } from '../../../wrong-way-models';

export function useUpdateCar() {
  const source = useCarDataSource();
  const mutation = useZustandAction(
    ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return source.updateCar(id, input);
    },
    {
      onSuccess: () => {
        catalogModel.store.setState((state) => {
          return { refreshRequested: state.refreshRequested + 1 };
        });
      },
    },
  );

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
