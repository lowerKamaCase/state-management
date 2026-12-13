import { useEffectorAction } from '../../../shared/lib/effector/useEffectorAction';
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
  const mutation = useEffectorAction(
    (input: CreateCarInput) => {
      return createCar(input);
    },
    {
      onSuccess: async () => {
        catalogModel.refreshRequested();
        onSuccess();
      },
    },
  );

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
