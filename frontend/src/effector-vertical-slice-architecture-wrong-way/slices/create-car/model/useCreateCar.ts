import { useEffectorAction } from '../../../../shared/lib/effector/useEffectorAction';
import type { VerticalSliceDataSource } from '../../../common/data-source';
import { catalogModel } from '../../../wrong-way-models';

export function useCreateCar(args: {
  createCar: VerticalSliceDataSource['createCar'];
}) {
  const createCar = args.createCar;

  const mutation = useEffectorAction(createCar, {
    onSuccess: () => {
      catalogModel.refreshRequested();
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
