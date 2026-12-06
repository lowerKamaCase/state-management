import { useJotaiResource } from '../../../../shared/lib/jotai/useJotaiResource';
import { useCarDataSource } from './dataSource';
import type { CarsQueryParams } from './types/cars-query-params';

export function useCarsList(params: CarsQueryParams) {
  const source = useCarDataSource();
  const query = useJotaiResource({
    key: ['jotai-fsd', 'cars', source.mode, params],
    load: () => {
      return source.listCars(params);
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
