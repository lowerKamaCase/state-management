import { useXstateAction } from '../../../shared/lib/xstate/useXstateAction';
import type { CarRepository } from '../../application/ports/CarRepository';
import type { UpdateCarInput } from '../../domain';

export function useUpdateCar(
  repository: CarRepository,
  { onSuccess }: { onSuccess: () => void },
) {
  const mutation = useXstateAction(
    ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return repository.update(id, input);
    },
    { onSuccess },
  );

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
