import { useReatomAction } from '../../../../shared/lib/reatom/useReatomAction';
import { useVerticalSliceDataSource } from '../../../common/data-source';
import { catalogModel } from '../../../wrong-way-models';

export function useCreateCar() {
  const { createCar } = useVerticalSliceDataSource();
  const mutation = useReatomAction(createCar, {
    onSuccess: () => {
      catalogModel.refreshRequestedAtom(catalogModel.getCtx(), (value) => {
        return value + 1;
      });
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
