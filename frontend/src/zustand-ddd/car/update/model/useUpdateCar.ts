import { useZustandAction } from '../../../../shared/lib/zustand/useZustandAction';
import type { UpdateCarInput } from '../../../car/domain';
import type { DddDataSource } from '../../../data-source';

export function useUpdateCar(
  args: {
    onSuccess: () => void | Promise<unknown>;
  } & { updateCar: DddDataSource['updateCar'] },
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
