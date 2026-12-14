import { useReatomAction } from '../../../../shared/lib/reatom/useReatomAction';
import type { VerticalSliceDataSource } from '../../../common/data-source';
import { catalogModel } from '../../../wrong-way-models';

export function useDeleteCar(
  args: { onSuccess: () => void } & {
    deleteCar: VerticalSliceDataSource['deleteCar'];
  },
) {
  const deleteCar = args.deleteCar;
  const { onSuccess } = args;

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
