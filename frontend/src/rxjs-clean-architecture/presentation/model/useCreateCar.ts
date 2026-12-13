import { useRxjsAction } from '../../../shared/lib/rxjs/useRxjsAction';
import type { CarRepository } from '../../application/ports/CarRepository';
import type { CreateCarInput } from '../../domain';

export function useCreateCar({
  createCar,
  onSuccess,
}: {
  createCar: CarRepository['create'];
  onSuccess: () => void;
}) {
  const mutation = useRxjsAction(
    (input: CreateCarInput) => {
      return createCar(input);
    },
    { onSuccess },
  );

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
