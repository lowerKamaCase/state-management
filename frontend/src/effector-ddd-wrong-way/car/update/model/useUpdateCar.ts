import { useEffectorAction } from '../../../../shared/lib/effector/useEffectorAction';
import type { UpdateCarInput } from '../../../car/domain';
import { useDddSource } from '../../../source-context';
import { catalogModel } from '../../../wrong-way-models';

export function useUpdateCar() {
  const source = useDddSource();
  const mutation = useEffectorAction(
    ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return source.updateCar(id, input);
    },
    {
      onSuccess: () => {
        catalogModel.refreshRequested();
      },
    },
  );

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
