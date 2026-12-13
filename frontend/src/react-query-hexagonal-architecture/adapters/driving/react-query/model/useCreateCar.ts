import { useMutation } from '@tanstack/react-query';
import type { ForEditingCars } from '../../../../hexagon/application/ports';
import type { CreateCarInput } from '../../../../hexagon/domain';

export function useCreateCar({
  createCar,
  onSuccess,
}: {
  createCar: ForEditingCars['createCar'];
  onSuccess: () => void;
}) {
  const mutation = useMutation({
    mutationFn: (input: CreateCarInput) => {
      return createCar(input);
    },
    onSuccess,
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
