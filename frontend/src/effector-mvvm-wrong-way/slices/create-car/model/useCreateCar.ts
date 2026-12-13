import { useEffectorAction } from '../../../../shared/lib/effector/useEffectorAction';
import { useMvvmSource } from '../../../source-context';
import { catalogModel } from '../../../wrong-way-models';

export function useCreateCar() {
  const source = useMvvmSource();
  const mutation = useEffectorAction(source.createCar, {
    onSuccess: () => {
      catalogModel.refreshRequested();
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
