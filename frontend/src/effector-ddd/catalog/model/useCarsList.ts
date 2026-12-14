import { useEffectorResource } from '../../../shared/lib/effector/useEffectorResource';
import type { DddDataSource } from '../../data-source';
import type { CarsQueryParams } from './types/cars-query-params';

export function useCarsList(args: {
  params: CarsQueryParams;
  listCars: DddDataSource['listCars'];
  mode: DddDataSource['mode'];
}) {
  const listCars = args.listCars;
  const mode = args.mode;
  const params = args.params;

  const query = useEffectorResource({
    key: ['effector-ddd', mode, 'cars', params],
    load: () => {
      return listCars(params);
    },
  });
  return {
    cars: query.data?.data ?? [],
    pagination: query.data?.meta,
    isLoading: query.isLoading || query.isFetching,
    error: query.error,
    refetch: query.refetch,
  };
}
