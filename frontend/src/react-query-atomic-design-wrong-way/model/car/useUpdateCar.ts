import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { CarsDataSource } from '../../dataSource';
import type { UpdateCarInput } from './types/update-car-input';

export function useUpdateCar(args: {
  updateCar: CarsDataSource['updateCar'];
  mode: 'http' | 'indexeddb';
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
        queryKey: ['atomic-design-wrong-way', 'cars', mode],
      });
    },
  });

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
