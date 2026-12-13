import { useMobxAction } from '../../../shared/lib/mobx/useMobxAction';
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
  const mutation = useMobxAction(
    ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return updateCar(id, input);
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

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
