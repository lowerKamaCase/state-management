import { useXstateAction } from '../../../../shared/lib/xstate/useXstateAction';
import type { VerticalSliceDataSource } from '../../../common/data-source';

export function useCreateCar(
  args: {
    onSuccess: () => void | Promise<unknown>;
  } & { createCar: VerticalSliceDataSource['createCar'] },
) {
  const createCar = args.createCar;
  const { onSuccess } = args;

  const mutation = useXstateAction(createCar, { onSuccess });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
