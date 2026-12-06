import { useEffectorAction } from '../../../../shared/lib/effector/useEffectorAction';
import { useTaskDataSource } from '../../../entities/preparation-task/model/dataSource';

export function useAddPreparationTask({
  onSuccess,
}: {
  onSuccess: () => void;
}) {
  const source = useTaskDataSource();
  const mutation = useEffectorAction(
    ({ carId, title }: { carId: string; title: string }) => {
      return source.addTask(carId, title);
    },
    { onSuccess },
  );

  return {
    addTask: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
