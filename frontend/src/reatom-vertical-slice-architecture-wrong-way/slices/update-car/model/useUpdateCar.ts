import { useReatomAction } from '../../../../shared/lib/reatom/useReatomAction';
import type { UpdateCarInput } from '../../../common/car-domain';
import { useVerticalSliceDataSource } from '../../../common/data-source';
import { catalogModel } from '../../../wrong-way-models';

export function useUpdateCar() {
  const { updateCar } = useVerticalSliceDataSource();
  const mutation = useReatomAction(
    ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return updateCar(id, input);
    },
    {
      onSuccess: () => {
        catalogModel.refreshRequestedAtom(catalogModel.getCtx(), (value) => {
          return value + 1;
        });
      },
    },
  );

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
