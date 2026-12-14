import { useEffectorAction } from '../../../../shared/lib/effector/useEffectorAction';
import type { DddDataSource } from '../../../data-source';

export function useCreateCar(
  args: {
    onSuccess: () => void | Promise<unknown>;
  } & { createCar: DddDataSource['createCar'] },
) {
  const createCar = args.createCar;
  const { onSuccess } = args;

  const mutation = useEffectorAction(createCar, { onSuccess });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
