import { useZustandAction } from '../../../../shared/lib/zustand/useZustandAction';
import { useTaskDataSource } from '../../../entities/preparation-task/model/dataSource';

export function useAddPreparationTask({
  onSuccess,
}: {
  onSuccess: () => void;
}) {
  const source = useTaskDataSource();
  const mutation = useZustandAction(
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
