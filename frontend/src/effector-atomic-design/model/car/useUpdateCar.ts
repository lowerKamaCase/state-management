import { useEffectorAction } from '../../../shared/lib/effector/useEffectorAction';
import { useCarsDataSource } from '../../dataSource';
import type { UpdateCarInput } from './types/update-car-input';

export function useUpdateCar({ onSuccess }: { onSuccess?: () => void } = {}) {
  const { source } = useCarsDataSource();
  const mutation = useEffectorAction(
    ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return source.updateCar(id, input);
    },
    { onSuccess },
  );

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
