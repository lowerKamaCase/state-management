import { useMutation } from '@tanstack/react-query';
import type { UpdateCarInput } from '../../../entities/car';
import type { CarDataSource } from '../../../entities/car/model/dataSource';

export function useUpdateCar(
  args: { onSuccess: () => void } & { updateCar: CarDataSource['updateCar'] },
) {
  const updateCar = args.updateCar;
  const { onSuccess } = args;

  const mutation = useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return updateCar(id, input);
    },
    onSuccess,
  });

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
