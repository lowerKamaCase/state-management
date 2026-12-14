import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { UpdateCarInput } from '../../../entities/car';
import type { CarDataSource } from '../../../entities/car/model/dataSource';

export function useUpdateCar(args: {
  updateCar: CarDataSource['updateCar'];
  mode: CarDataSource['mode'];
}) {
  const updateCar = args.updateCar;
  const mode = args.mode;

  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return updateCar(id, input);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ['fsd-wrong-way', 'cars', mode],
      });
    },
  });

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
