import { useXstateAction } from '../../../shared/lib/xstate/useXstateAction';
import type { CarRepository } from '../../application/ports/CarRepository';
import type { CreateCarInput } from '../../domain';
import { catalogModel } from './useCarsList';

export function useCreateCar({
  createCar,
  onSuccess,
}: {
  createCar: CarRepository['create'];
  onSuccess: () => void;
}) {
  const mutation = useXstateAction(
    (input: CreateCarInput) => {
      return createCar(input);
    },
    {
      onSuccess: async () => {
        catalogModel.actor.send({ type: 'REFRESH' });
        onSuccess();
      },
    },
  );

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
