import { useMvvmSource } from '../../source-context';
import { taskModel } from '../../wrong-way-models';

export function usePreparationTasks(carId: string) {
  const source = useMvvmSource();
  const q = taskModel.useResource({
    key: ['effector-mvvm-wrong-way', 'tasks', source.mode, carId],
    load: () => {
      return source.listTasks(carId);
    },
  });
  return {
    tasks: q.data ?? [],
    isLoading: q.isLoading,
    error: q.error,
    refetch: q.refetch,
  };
}
