import { useXstateAction } from '../../../../shared/lib/xstate/useXstateAction';
import type { VerticalSliceDataSource } from '../../../common/data-source';

export function useDeleteCar(
  args: { onSuccess: () => void } & {
    deleteCar: VerticalSliceDataSource['deleteCar'];
  },
) {
  const deleteCar = args.deleteCar;
  const { onSuccess } = args;

  const mutation = useXstateAction(deleteCar, { onSuccess });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
