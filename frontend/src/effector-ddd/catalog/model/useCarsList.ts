import { useEffectorResource } from '../../../shared/lib/effector/useEffectorResource';
import { useDddSource } from '../../source-context';
import type { CarsQueryParams } from './types/cars-query-params';

export function useCarsList(params: CarsQueryParams) {
  const source = useDddSource();
  const query = useEffectorResource({
    key: ['effector-ddd', source.mode, 'cars', params],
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
