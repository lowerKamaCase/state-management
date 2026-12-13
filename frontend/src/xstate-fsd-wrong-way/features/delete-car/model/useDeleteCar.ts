import { useXstateAction } from '../../../../shared/lib/xstate/useXstateAction';
import { useCarDataSource } from '../../../entities/car/model/dataSource';
import { catalogModel } from '../../../wrong-way-models';

export function useDeleteCar({ onSuccess }: { onSuccess: () => void }) {
  const source = useCarDataSource();
  const mutation = useXstateAction(source.deleteCar, {
    onSuccess: () => {
      catalogModel.actor.send({ type: 'REFRESH' });
      onSuccess();
    },
  });

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
