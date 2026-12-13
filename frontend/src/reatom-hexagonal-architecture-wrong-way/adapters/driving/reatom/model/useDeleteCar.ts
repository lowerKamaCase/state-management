import { useReatomAction } from '../../../../../shared/lib/reatom/useReatomAction';
import type { ForEditingCars } from '../../../../hexagon/application/ports';
import { catalogModel } from '../../../../wrong-way-models';

export function useDeleteCar({
  deleteCar,
  onSuccess,
}: {
  deleteCar: ForEditingCars['deleteCar'];
  onSuccess: () => void;
}) {
  const mutation = useReatomAction(
    (id: string) => {
      return deleteCar(id);
    },
    {
      onSuccess: () => {
        catalogModel.refreshRequestedAtom(catalogModel.getCtx(), (value) => {
          return value + 1;
        });
        onSuccess();
      },
    },
  );

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
