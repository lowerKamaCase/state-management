import { useZustandResource } from '../../../shared/lib/zustand/useZustandResource';
import { useDddSource } from '../../source-context';
import type { CarsQueryParams } from './types/cars-query-params';

export function useCarsList(params: CarsQueryParams) {
  const source = useDddSource();
  const query = useZustandResource({
    key: ['zustand-ddd', source.mode, 'cars', params],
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
