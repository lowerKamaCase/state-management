import { useEffectorAction } from '../../../../shared/lib/effector/useEffectorAction';
import { useCarDataSource } from '../../../entities/car/model/dataSource';

export function useCreateCar({ onSuccess }: { onSuccess: () => void }) {
  const source = useCarDataSource();
  const mutation = useEffectorAction(source.createCar, { onSuccess });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
