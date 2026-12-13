import { useReatomAction } from '../../../../shared/lib/reatom/useReatomAction';
import { useMvvmSource } from '../../../source-context';
import { catalogModel } from '../../../wrong-way-models';

export function useCreateCar() {
  const source = useMvvmSource();
  const mutation = useReatomAction(source.createCar, {
    onSuccess: () => {
      catalogModel.refreshRequestedAtom(catalogModel.getCtx(), (value) => {
        return value + 1;
      });
    },
  });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
