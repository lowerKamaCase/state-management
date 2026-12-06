import { useXstateAction } from '../../../../shared/lib/xstate/useXstateAction';
import { useCarDataSource } from '../../../entities/car/model/dataSource';

export function useCreateCar({ onSuccess }: { onSuccess: () => void }) {
  const source = useCarDataSource();
  const mutation = useXstateAction(source.createCar, { onSuccess });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
