import { useReatomAction } from '../../../shared/lib/reatom/useReatomAction';
import type { CarRepository } from '../../application/ports/CarRepository';
import { catalogModel } from './useCarsList';

export function useDeleteCar({
  removeCar,
  onSuccess,
}: {
  removeCar: CarRepository['remove'];
  onSuccess: () => void;
}) {
  const mutation = useReatomAction(
    (id: string) => {
      return removeCar(id);
    },
    {
      onSuccess: async () => {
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
