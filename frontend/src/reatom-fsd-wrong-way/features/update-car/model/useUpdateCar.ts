import { useReatomAction } from '../../../../shared/lib/reatom/useReatomAction';
import { type CarDataSource, type UpdateCarInput } from '../../../entities/car';
import { catalogModel } from '../../../wrong-way-models';

export function useUpdateCar(args: { updateCar: CarDataSource['updateCar'] }) {
  const updateCar = args.updateCar;

  const mutation = useReatomAction(
    ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return updateCar(id, input);
    },
    {
      onSuccess: () => {
        catalogModel.refreshRequestedAtom(catalogModel.getCtx(), (value) => {
          return value + 1;
        });
      },
    },
  );

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
