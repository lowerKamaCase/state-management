import { useZustandAction } from '../../../../shared/lib/zustand/useZustandAction';
import type { UpdateCarInput } from '../../../car/domain';
import type { DddDataSource } from '../../../data-source';
import { catalogModel } from '../../../wrong-way-models';

export function useUpdateCar(args: { updateCar: DddDataSource['updateCar'] }) {
  const updateCar = args.updateCar;

  const mutation = useZustandAction(
    ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return updateCar(id, input);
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
