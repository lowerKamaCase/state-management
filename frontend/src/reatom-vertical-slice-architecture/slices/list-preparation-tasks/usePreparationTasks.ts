import { useReatomResource } from '../../../shared/lib/reatom/useReatomResource';
import type { VerticalSliceDataSource } from '../../common/data-source';

export function usePreparationTasks(args: {
  carId: string;
  listTasks: VerticalSliceDataSource['listTasks'];
  mode: VerticalSliceDataSource['mode'];
}) {
  const listTasks = args.listTasks;
  const mode = args.mode;
  const carId = args.carId;

  const query = useReatomResource({
    key: ['reatom-vertical-slice', 'preparation-tasks', mode, carId],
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
