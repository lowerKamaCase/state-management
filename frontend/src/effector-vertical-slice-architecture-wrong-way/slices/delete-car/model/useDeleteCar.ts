import { useEffectorAction } from '../../../../shared/lib/effector/useEffectorAction';
import type { VerticalSliceDataSource } from '../../../common/data-source';
import { catalogModel } from '../../../wrong-way-models';

export function useDeleteCar(
  args: { onSuccess: () => void } & {
    deleteCar: VerticalSliceDataSource['deleteCar'];
  },
) {
  const deleteCar = args.deleteCar;
  const { onSuccess } = args;

  const mutation = useEffectorAction(deleteCar, {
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
