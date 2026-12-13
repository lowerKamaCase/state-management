import { useRxjsAction } from '../../../../shared/lib/rxjs/useRxjsAction';
import { useDddSource } from '../../../source-context';
import { catalogModel } from '../../../wrong-way-models';

export function useCreateCar() {
  const source = useDddSource();
  const mutation = useRxjsAction(source.createCar, {
    onSuccess: () => {
      catalogModel.refreshRequested.next();
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
