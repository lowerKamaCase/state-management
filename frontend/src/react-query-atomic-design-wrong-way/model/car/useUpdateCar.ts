import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useCarsDataSource } from '../../dataSource';
import type { UpdateCarInput } from './types/update-car-input';

export function useUpdateCar() {
  const { source, mode } = useCarsDataSource();
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return source.updateCar(id, input);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ['atomic-design-wrong-way', 'cars', mode],
      });
    },
  });

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
