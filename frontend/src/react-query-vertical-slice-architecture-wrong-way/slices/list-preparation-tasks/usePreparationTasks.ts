import { useQuery } from '@tanstack/react-query';
import type { VerticalSliceDataSource } from '../../common/data-source';

export function usePreparationTasks(args: {
  carId: string;
  listTasks: VerticalSliceDataSource['listTasks'];
  mode: VerticalSliceDataSource['mode'];
}) {
  const listTasks = args.listTasks;
  const mode = args.mode;
  const carId = args.carId;

  const query = useQuery({
    queryKey: ['vertical-slice-wrong-way', 'preparation-tasks', mode, carId],
    queryFn: () => {
      return listTasks(carId);
    },
  });

  return {
    tasks: query.data ?? [],
    isLoading: query.isLoading,
    error: query.error?.message ?? null,
    refetch: query.refetch,
  };
}
