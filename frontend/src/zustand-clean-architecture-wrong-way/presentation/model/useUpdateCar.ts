import { useZustandAction } from '../../../shared/lib/zustand/useZustandAction';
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
  const mutation = useZustandAction(
    ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return updateCar(id, input);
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

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
