import { useMobxAction } from '../../../../shared/lib/mobx/useMobxAction';
import { useMvvmSource } from '../../../source-context';
import { catalogModel } from '../../../wrong-way-models';

export function useCreateCar() {
  const source = useMvvmSource();
  const mutation = useMobxAction(source.createCar, {
    onSuccess: () => {
      catalogModel.refreshRequested.set(
        catalogModel.refreshRequested.get() + 1,
      );
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
