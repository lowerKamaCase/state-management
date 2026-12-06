import { useMutation } from '@tanstack/react-query';
import type { ForEditingCars } from '../../../../hexagon/application/ports';

export function useDeleteCar(
  editing: ForEditingCars,
  { onSuccess }: { onSuccess: () => void },
) {
  const mutation = useMutation({
    mutationFn: (id: string) => {
      return editing.deleteCar(id);
    },
    onSuccess,
  });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error?.message ?? null,
  };
}
