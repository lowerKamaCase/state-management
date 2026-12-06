import { useMobxAction } from '../../../../shared/lib/mobx/useMobxAction';
import { useCarDataSource } from '../../../entities/car/model/dataSource';

export function useCreateCar({ onSuccess }: { onSuccess: () => void }) {
  const source = useCarDataSource();
  const mutation = useMobxAction(source.createCar, { onSuccess });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
