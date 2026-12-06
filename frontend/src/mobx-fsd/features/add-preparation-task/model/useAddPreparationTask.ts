import { useMobxAction } from '../../../../shared/lib/mobx/useMobxAction';
import { useTaskDataSource } from '../../../entities/preparation-task/model/dataSource';

export function useAddPreparationTask({
  onSuccess,
}: {
  onSuccess: () => void;
}) {
  const source = useTaskDataSource();
  const mutation = useMobxAction(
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
