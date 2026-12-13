import { useReatomAction } from '../../../shared/lib/reatom/useReatomAction';
import { useCarsDataSource } from '../../dataSource';
import { catalogModel } from '../../wrong-way-models';

export function useDeleteCar({ onSuccess }: { onSuccess?: () => void } = {}) {
  const { source } = useCarsDataSource();
  const mutation = useReatomAction(source.deleteCar, {
    onSuccess: () => {
      catalogModel.refreshRequestedAtom(catalogModel.getCtx(), (value) => {
        return value + 1;
      });
      onSuccess?.();
    },
  });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
