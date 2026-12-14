import { useReatomAction } from '../../../../shared/lib/reatom/useReatomAction';
import type { CarDataSource } from '../../../entities/car/model/dataSource';
import { catalogModel } from '../../../wrong-way-models';

export function useDeleteCar(
  args: { onSuccess: () => void } & { deleteCar: CarDataSource['deleteCar'] },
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
