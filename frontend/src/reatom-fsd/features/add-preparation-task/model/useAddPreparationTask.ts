import { useReatomAction } from '../../../../shared/lib/reatom/useReatomAction';
import type { TaskDataSource } from '../../../entities/preparation-task/model/dataSource';

export function useAddPreparationTask(
  args: {
    onSuccess: () => void;
  } & { addTask: TaskDataSource['addTask'] },
) {
  const addTask = args.addTask;
  const { onSuccess } = args;

  const mutation = useReatomAction(
    ({ carId, title }: { carId: string; title: string }) => {
      return addTask(carId, title);
    },
    { onSuccess },
  );

  return {
    addTask: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
