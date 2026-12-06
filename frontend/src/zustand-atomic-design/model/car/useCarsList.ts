import { useZustandResource } from '../../../shared/lib/zustand/useZustandResource';
import { useCarsDataSource } from '../../dataSource';
import type { CarsQueryParams } from './types/cars-query-params';

export function useCarsList(params: CarsQueryParams) {
  const { source, mode } = useCarsDataSource();
  const query = useZustandResource({
    key: ['zustand-atomic-design', 'cars', mode, params],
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
