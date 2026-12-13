import { useReatomAction } from '../../../shared/lib/reatom/useReatomAction';
import { useCarsDataSource } from '../../dataSource';
import { catalogModel, taskModel } from '../../wrong-way-models';

export function useAddPreparationTask({
  onSuccess,
}: {
  onSuccess?: () => void;
} = {}) {
  const { source } = useCarsDataSource();
  const mutation = useReatomAction(
    ({ carId, title }: { carId: string; title: string }) => {
      return source.addTask(carId, title);
    },
    {
      onSuccess: () => {
        taskModel.refreshRequestedAtom(taskModel.getCtx(), (value) => {
          return value + 1;
        });
        catalogModel.refreshRequestedAtom(catalogModel.getCtx(), (value) => {
          return value + 1;
        });
        onSuccess?.();
      },
    },
  );

  return {
    addTask: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
