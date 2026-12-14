import { useMutation } from '@tanstack/react-query';
import type { MvvmDataSource } from '../../../data-source';

export function useCreateCar(
  args: { onSuccess: () => void } & { createCar: MvvmDataSource['createCar'] },
) {
  const createCar = args.createCar;
  const { onSuccess } = args;

  const mutation = useMutation({ mutationFn: createCar, onSuccess });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
