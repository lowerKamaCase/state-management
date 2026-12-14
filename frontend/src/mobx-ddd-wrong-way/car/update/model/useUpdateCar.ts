import { useMobxAction } from '../../../../shared/lib/mobx/useMobxAction';
import type { UpdateCarInput } from '../../../car/domain';
import type { DddDataSource } from '../../../data-source';
import { catalogModel } from '../../../wrong-way-models';

export function useUpdateCar(args: { updateCar: DddDataSource['updateCar'] }) {
  const updateCar = args.updateCar;

  const mutation = useMobxAction(
    ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return updateCar(id, input);
    },
    {
      onSuccess: () => {
        catalogModel.refreshRequested.set(
          catalogModel.refreshRequested.get() + 1,
        );
      },
    },
  );

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
