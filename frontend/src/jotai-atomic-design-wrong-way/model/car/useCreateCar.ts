import { useJotaiAction } from '../../../shared/lib/jotai/useJotaiAction';
import { useCarsDataSource } from '../../dataSource';
import { catalogModel } from '../../wrong-way-models';

export function useCreateCar({ onSuccess }: { onSuccess?: () => void } = {}) {
  const { source } = useCarsDataSource();
  const mutation = useJotaiAction(source.createCar, {
    onSuccess: () => {
      catalogModel.store.set(catalogModel.refreshRequestedAtom, (value) => {
        return value + 1;
      });
      onSuccess?.();
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
