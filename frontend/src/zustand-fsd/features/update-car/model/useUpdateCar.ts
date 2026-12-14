import { useZustandAction } from '../../../../shared/lib/zustand/useZustandAction';
import { type CarDataSource, type UpdateCarInput } from '../../../entities/car';

export function useUpdateCar(
  args: { onSuccess: () => void } & { updateCar: CarDataSource['updateCar'] },
) {
  const updateCar = args.updateCar;
  const { onSuccess } = args;

  const mutation = useZustandAction(
    ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return updateCar(id, input);
    },
    { onSuccess },
  );

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
