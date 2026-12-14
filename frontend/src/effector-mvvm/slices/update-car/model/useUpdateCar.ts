import { useEffectorAction } from '../../../../shared/lib/effector/useEffectorAction';
import type { UpdateCarInput } from '../../../common/car-domain';
import type { MvvmDataSource } from '../../../data-source';

export function useUpdateCar(
  args: { onSuccess: () => void } & { updateCar: MvvmDataSource['updateCar'] },
) {
  const updateCar = args.updateCar;
  const { onSuccess } = args;

  const mutation = useEffectorAction(
    ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return updateCar(id, input);
    },
    { onSuccess },
  );

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
