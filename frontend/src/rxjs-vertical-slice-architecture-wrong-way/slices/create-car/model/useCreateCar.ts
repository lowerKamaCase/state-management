import { useRxjsAction } from '../../../../shared/lib/rxjs/useRxjsAction';
import type { VerticalSliceDataSource } from '../../../common/data-source';
import { catalogModel } from '../../../wrong-way-models';

export function useCreateCar(args: {
  createCar: VerticalSliceDataSource['createCar'];
}) {
  const createCar = args.createCar;

  const mutation = useRxjsAction(createCar, {
    onSuccess: () => {
      catalogModel.refreshRequested.next();
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
