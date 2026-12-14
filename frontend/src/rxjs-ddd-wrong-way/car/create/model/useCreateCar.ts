import { useRxjsAction } from '../../../../shared/lib/rxjs/useRxjsAction';
import type { DddDataSource } from '../../../data-source';
import { catalogModel } from '../../../wrong-way-models';

export function useCreateCar(args: { createCar: DddDataSource['createCar'] }) {
  const createCar = args.createCar;

  const mutation = useRxjsAction(createCar, {
    onSuccess: () => {
      catalogModel.refreshRequested.next();
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
