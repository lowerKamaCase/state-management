import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useCarDataSource } from '../../../entities/car/model/dataSource';

export function useCreateCar() {
  const source = useCarDataSource();
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: source.createCar,
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ['fsd-wrong-way', 'cars', source.mode],
      });
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
