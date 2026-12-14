import { useEffectorAction } from '../../../../shared/lib/effector/useEffectorAction';
import type { UpdateCarInput } from '../../../entities/car';
import type { CarDataSource } from '../../../entities/car/model/dataSource';
import { catalogModel } from '../../../wrong-way-models';

export function useUpdateCar(args: { updateCar: CarDataSource['updateCar'] }) {
  const updateCar = args.updateCar;

  const mutation = useEffectorAction(
    ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return updateCar(id, input);
    },
    {
      onSuccess: () => {
        catalogModel.refreshRequested();
      },
    },
  );

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
