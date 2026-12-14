import { useXstateAction } from '../../../../shared/lib/xstate/useXstateAction';
import type { MvvmDataSource } from '../../../data-source';

export function useCreateCar(
  args: { onSuccess: () => void } & { createCar: MvvmDataSource['createCar'] },
) {
  const createCar = args.createCar;
  const { onSuccess } = args;

  const mutation = useXstateAction(createCar, { onSuccess });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
