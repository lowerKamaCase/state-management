import { useEffectorAction } from '../../../../shared/lib/effector/useEffectorAction';
import { useMvvmSource } from '../../../source-context';
import { catalogModel } from '../../../wrong-way-models';

export function useDeleteCar({ onSuccess }: { onSuccess: () => void }) {
  const source = useMvvmSource();
  const mutation = useEffectorAction(source.deleteCar, {
    onSuccess: () => {
      catalogModel.refreshRequested();
      onSuccess();
    },
  });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
