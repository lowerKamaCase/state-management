import { useMobxAction } from '../../../../shared/lib/mobx/useMobxAction';
import type { VerticalSliceDataSource } from '../../../common/data-source';

export function useDeleteCar(
  args: { onSuccess: () => void } & {
    deleteCar: VerticalSliceDataSource['deleteCar'];
  },
) {
  const deleteCar = args.deleteCar;
  const { onSuccess } = args;

  const mutation = useMobxAction(deleteCar, { onSuccess });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
