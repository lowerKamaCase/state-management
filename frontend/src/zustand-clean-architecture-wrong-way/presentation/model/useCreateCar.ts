import { useZustandAction } from '../../../shared/lib/zustand/useZustandAction';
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
  const mutation = useZustandAction(
    (input: CreateCarInput) => {
      return createCar(input);
    },
    {
      onSuccess: async () => {
        catalogModel.store.setState((state) => {
          return { refreshRequested: state.refreshRequested + 1 };
        });
        onSuccess();
      },
    },
  );

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
