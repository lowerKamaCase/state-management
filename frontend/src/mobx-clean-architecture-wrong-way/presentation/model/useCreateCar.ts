import { useMobxAction } from '../../../shared/lib/mobx/useMobxAction';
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
  const mutation = useMobxAction(
    (input: CreateCarInput) => {
      return createCar(input);
    },
    {
      onSuccess: async () => {
        catalogModel.refreshRequested.set(
          catalogModel.refreshRequested.get() + 1,
        );
        onSuccess();
      },
    },
  );

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
