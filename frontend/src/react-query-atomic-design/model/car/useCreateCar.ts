import { useMutation } from '@tanstack/react-query';
import type { CarsDataSource } from '../../dataSource';

export function useCreateCar(
  args: { onSuccess?: () => void } & { createCar: CarsDataSource['createCar'] },
) {
  const createCar = args.createCar;
  const { onSuccess } = args;

  const mutation = useMutation({ mutationFn: createCar, onSuccess });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
