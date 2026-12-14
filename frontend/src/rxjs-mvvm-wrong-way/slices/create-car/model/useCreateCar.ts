import { useRxjsAction } from '../../../../shared/lib/rxjs/useRxjsAction';
import type { MvvmDataSource } from '../../../data-source';
import { catalogModel } from '../../../wrong-way-models';

export function useCreateCar(args: { createCar: MvvmDataSource['createCar'] }) {
  const createCar = args.createCar;

  const mutation = useRxjsAction(createCar, {
    onSuccess: () => {
      catalogModel.refreshRequested.next();
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
