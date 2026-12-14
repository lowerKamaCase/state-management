import { useJotaiAction } from '../../../../shared/lib/jotai/useJotaiAction';
import type { VerticalSliceDataSource } from '../../../common/data-source';
import { catalogModel } from '../../../wrong-way-models';

export function useCreateCar(args: {
  createCar: VerticalSliceDataSource['createCar'];
}) {
  const createCar = args.createCar;

  const mutation = useJotaiAction(createCar, {
    onSuccess: () => {
      catalogModel.store.set(catalogModel.refreshRequestedAtom, (value) => {
        return value + 1;
      });
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
