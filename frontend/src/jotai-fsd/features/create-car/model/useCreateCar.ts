import { useJotaiAction } from '../../../../shared/lib/jotai/useJotaiAction';
import { useCarDataSource } from '../../../entities/car/model/dataSource';

export function useCreateCar({ onSuccess }: { onSuccess: () => void }) {
  const source = useCarDataSource();
  const mutation = useJotaiAction(source.createCar, { onSuccess });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
