import { useReatomResource } from '../../../shared/lib/reatom/useReatomResource';
import type { MvvmDataSource } from '../../data-source';

export function usePreparationTasks(args: {
  carId: string;
  listTasks: MvvmDataSource['listTasks'];
  mode: MvvmDataSource['mode'];
}) {
  const listTasks = args.listTasks;
  const mode = args.mode;
  const carId = args.carId;

  const query = useReatomResource({
    key: ['reatom-mvvm', mode, 'preparation-tasks', carId],
    load: () => {
      return listTasks(carId);
    },
  });

  return {
    tasks: query.data ?? [],
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  };
}
