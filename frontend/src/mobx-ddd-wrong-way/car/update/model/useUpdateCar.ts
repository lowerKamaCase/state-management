import { useMobxAction } from '../../../../shared/lib/mobx/useMobxAction';
import type { UpdateCarInput } from '../../../car/domain';
import { useDddSource } from '../../../source-context';
import { catalogModel } from '../../../wrong-way-models';

export function useUpdateCar() {
  const source = useDddSource();
  const mutation = useMobxAction(
    ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return source.updateCar(id, input);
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
