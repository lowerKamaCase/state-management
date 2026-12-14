import { useEffectorResource } from '../../../shared/lib/effector/useEffectorResource';
import type { CarsDataSource } from '../../dataSource';
import type { CarsQueryParams } from './types/cars-query-params';

export function useCarsList(args: {
  params: CarsQueryParams;
  listCars: CarsDataSource['listCars'];
  mode: 'http' | 'indexeddb';
}) {
  const listCars = args.listCars;
  const mode = args.mode;
  const params = args.params;

  const query = useEffectorResource({
    key: ['effector-atomic-design', 'cars', mode, params],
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
