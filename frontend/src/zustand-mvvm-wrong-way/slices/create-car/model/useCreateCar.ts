import { useZustandAction } from '../../../../shared/lib/zustand/useZustandAction';
import type { MvvmDataSource } from '../../../data-source';
import { catalogModel } from '../../../wrong-way-models';

export function useCreateCar(args: { createCar: MvvmDataSource['createCar'] }) {
  const createCar = args.createCar;

  const mutation = useZustandAction(createCar, {
    onSuccess: () => {
      catalogModel.store.setState((state) => {
        return { refreshRequested: state.refreshRequested + 1 };
      });
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
