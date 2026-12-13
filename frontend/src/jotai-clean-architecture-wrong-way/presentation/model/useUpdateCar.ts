import { useJotaiAction } from '../../../shared/lib/jotai/useJotaiAction';
import type { CarRepository } from '../../application/ports/CarRepository';
import type { UpdateCarInput } from '../../domain';
import { catalogModel } from './useCarsList';

export function useUpdateCar({
  updateCar,
  onSuccess,
}: {
  updateCar: CarRepository['update'];
  onSuccess: () => void;
}) {
  const mutation = useJotaiAction(
    ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return updateCar(id, input);
    },
    {
      onSuccess: async () => {
        catalogModel.store.set(catalogModel.refreshRequestedAtom, (value) => {
          return value + 1;
        });
        onSuccess();
      },
    },
  );

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
