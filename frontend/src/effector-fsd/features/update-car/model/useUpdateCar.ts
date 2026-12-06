import { useEffectorAction } from '../../../../shared/lib/effector/useEffectorAction';
import type { UpdateCarInput } from '../../../entities/car';
import { useCarDataSource } from '../../../entities/car/model/dataSource';

export function useUpdateCar({ onSuccess }: { onSuccess: () => void }) {
  const source = useCarDataSource();
  const mutation = useEffectorAction(
    ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return source.updateCar(id, input);
    },
    { onSuccess },
  );

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
