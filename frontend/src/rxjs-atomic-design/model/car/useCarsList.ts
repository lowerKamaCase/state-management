import { useRxjsResource } from '../../../shared/lib/rxjs/useRxjsResource';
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

  const query = useRxjsResource({
    key: ['rxjs-atomic-design', 'cars', mode, params],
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
