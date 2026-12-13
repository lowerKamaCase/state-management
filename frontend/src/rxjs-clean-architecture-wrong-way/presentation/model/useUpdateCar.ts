import { useRxjsAction } from '../../../shared/lib/rxjs/useRxjsAction';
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
  const mutation = useRxjsAction(
    ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return updateCar(id, input);
    },
    {
      onSuccess: async () => {
        catalogModel.refreshRequested.next();
        onSuccess();
      },
    },
  );

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
