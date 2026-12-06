import { useMobxAction } from '../../../shared/lib/mobx/useMobxAction';
import type { CarRepository } from '../../application/ports/CarRepository';
import type { UpdateCarInput } from '../../domain';

export function useUpdateCar(
  repository: CarRepository,
  { onSuccess }: { onSuccess: () => void },
) {
  const mutation = useMobxAction(
    ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return repository.update(id, input);
    },
    { onSuccess },
  );

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
