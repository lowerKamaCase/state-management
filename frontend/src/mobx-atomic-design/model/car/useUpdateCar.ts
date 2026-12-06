import { useMobxAction } from '../../../shared/lib/mobx/useMobxAction';
import { useCarsDataSource } from '../../dataSource';
import type { UpdateCarInput } from './types/update-car-input';

export function useUpdateCar({ onSuccess }: { onSuccess?: () => void } = {}) {
  const { source } = useCarsDataSource();
  const mutation = useMobxAction(
    ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return source.updateCar(id, input);
    },
    { onSuccess },
  );

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
