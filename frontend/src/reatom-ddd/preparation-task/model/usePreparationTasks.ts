import { useReatomResource } from '../../../shared/lib/reatom/useReatomResource';
import type { DddDataSource } from '../../data-source';

export function usePreparationTasks(args: {
  carId: string;
  listTasks: DddDataSource['listTasks'];
  mode: DddDataSource['mode'];
}) {
  const listTasks = args.listTasks;
  const mode = args.mode;
  const carId = args.carId;

  const query = useReatomResource({
    key: ['reatom-ddd', mode, 'preparation-tasks', carId],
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
