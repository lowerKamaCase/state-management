import { useZustandAction } from '../../../../shared/lib/zustand/useZustandAction';
import { useMvvmSource } from '../../../source-context';
import { catalogModel } from '../../../wrong-way-models';

export function useCreateCar() {
  const source = useMvvmSource();
  const mutation = useZustandAction(source.createCar, {
    onSuccess: () => {
      catalogModel.store.setState((state) => {
        return { refreshRequested: state.refreshRequested + 1 };
      });
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
