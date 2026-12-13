import { useReatomAction } from '../../../../shared/lib/reatom/useReatomAction';
import { useVerticalSliceDataSource } from '../../../common/data-source';
import { catalogModel } from '../../../wrong-way-models';

export function useDeleteCar({ onSuccess }: { onSuccess: () => void }) {
  const { deleteCar } = useVerticalSliceDataSource();
  const mutation = useReatomAction(deleteCar, {
    onSuccess: () => {
      catalogModel.refreshRequestedAtom(catalogModel.getCtx(), (value) => {
        return value + 1;
      });
      onSuccess();
    },
  });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
