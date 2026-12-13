import { useRxjsAction } from '../../../../shared/lib/rxjs/useRxjsAction';
import type { UpdateCarInput } from '../../../car/domain';
import { useDddSource } from '../../../source-context';
import { catalogModel } from '../../../wrong-way-models';

export function useUpdateCar() {
  const source = useDddSource();
  const mutation = useRxjsAction(
    ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return source.updateCar(id, input);
    },
    {
      onSuccess: () => {
        catalogModel.refreshRequested.next();
      },
    },
  );

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
