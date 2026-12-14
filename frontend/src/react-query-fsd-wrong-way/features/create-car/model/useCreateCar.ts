import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { CarDataSource } from '../../../entities/car/model/dataSource';

export function useCreateCar(args: {
  createCar: CarDataSource['createCar'];
  mode: CarDataSource['mode'];
}) {
  const createCar = args.createCar;
  const mode = args.mode;

  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: createCar,
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ['fsd-wrong-way', 'cars', mode],
      });
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
