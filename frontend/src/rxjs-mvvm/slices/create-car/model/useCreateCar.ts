import { useRxjsAction } from '../../../../shared/lib/rxjs/useRxjsAction';
import type { MvvmDataSource } from '../../../data-source';

export function useCreateCar(
  args: { onSuccess: () => void } & { createCar: MvvmDataSource['createCar'] },
) {
  const createCar = args.createCar;
  const { onSuccess } = args;

  const mutation = useRxjsAction(createCar, { onSuccess });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
