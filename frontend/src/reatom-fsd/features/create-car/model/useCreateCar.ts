import { useReatomAction } from '../../../../shared/lib/reatom/useReatomAction';
import { useCarDataSource } from '../../../entities/car/model/dataSource';

export function useCreateCar({ onSuccess }: { onSuccess: () => void }) {
  const source = useCarDataSource();
  const mutation = useReatomAction(source.createCar, { onSuccess });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
