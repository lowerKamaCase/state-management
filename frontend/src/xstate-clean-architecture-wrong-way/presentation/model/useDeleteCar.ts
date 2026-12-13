import { useXstateAction } from '../../../shared/lib/xstate/useXstateAction';
import type { CarRepository } from '../../application/ports/CarRepository';
import { catalogModel } from './useCarsList';

export function useDeleteCar({
  removeCar,
  onSuccess,
}: {
  removeCar: CarRepository['remove'];
  onSuccess: () => void;
}) {
  const mutation = useXstateAction(
    (id: string) => {
      return removeCar(id);
    },
    {
      onSuccess: async () => {
        catalogModel.actor.send({ type: 'REFRESH' });
        onSuccess();
      },
    },
  );

  return {
    deleteCar: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
