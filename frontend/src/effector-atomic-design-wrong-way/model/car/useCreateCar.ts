import { useEffectorAction } from '../../../shared/lib/effector/useEffectorAction';
import { useCarsDataSource } from '../../dataSource';
import { catalogModel } from '../../wrong-way-models';

export function useCreateCar({ onSuccess }: { onSuccess?: () => void } = {}) {
  const { source } = useCarsDataSource();
  const mutation = useEffectorAction(source.createCar, {
    onSuccess: () => {
      catalogModel.refreshRequested();
      onSuccess?.();
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
