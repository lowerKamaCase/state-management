import { useReatomAction } from '../../../shared/lib/reatom/useReatomAction';
import { useCarsDataSource } from '../../dataSource';
import { catalogModel } from '../../wrong-way-models';

export function useCreateCar({ onSuccess }: { onSuccess?: () => void } = {}) {
  const { source } = useCarsDataSource();
  const mutation = useReatomAction(source.createCar, {
    onSuccess: () => {
      catalogModel.refreshRequestedAtom(catalogModel.getCtx(), (value) => {
        return value + 1;
      });
      onSuccess?.();
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
