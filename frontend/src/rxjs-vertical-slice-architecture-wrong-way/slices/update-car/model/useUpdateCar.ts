import { useRxjsAction } from '../../../../shared/lib/rxjs/useRxjsAction';
import type { UpdateCarInput } from '../../../common/car-domain';
import { useVerticalSliceDataSource } from '../../../common/data-source';
import { catalogModel } from '../../../wrong-way-models';

export function useUpdateCar() {
  const { updateCar } = useVerticalSliceDataSource();
  const mutation = useRxjsAction(
    ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return updateCar(id, input);
    },
    {
      onSuccess: () => {
        catalogModel.refreshRequested.next();
      },
    },
  );

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
