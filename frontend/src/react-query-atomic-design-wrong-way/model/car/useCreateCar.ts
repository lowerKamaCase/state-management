import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { CarsDataSource } from '../../dataSource';

export function useCreateCar(args: {
  createCar: CarsDataSource['createCar'];
  mode: 'http' | 'indexeddb';
}) {
  const createCar = args.createCar;
  const mode = args.mode;

  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: createCar,
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ['atomic-design-wrong-way', 'cars', mode],
      });
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
