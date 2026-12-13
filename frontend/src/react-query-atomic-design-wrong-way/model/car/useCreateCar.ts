import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useCarsDataSource } from '../../dataSource';

export function useCreateCar() {
  const { source, mode } = useCarsDataSource();
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: source.createCar,
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ['atomic-design-wrong-way', 'cars', mode],
      });
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
