import { useZustandResource } from '../../../../shared/lib/zustand/useZustandResource';
import { useCarDataSource } from './dataSource';
import type { CarsQueryParams } from './types/cars-query-params';

export function useCarsList(params: CarsQueryParams) {
  const source = useCarDataSource();
  const query = useZustandResource({
    key: ['zustand-fsd', 'cars', source.mode, params],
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
