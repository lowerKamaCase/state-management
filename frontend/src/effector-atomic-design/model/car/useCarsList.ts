import { useEffectorResource } from '../../../shared/lib/effector/useEffectorResource';
import { useCarsDataSource } from '../../dataSource';
import type { CarsQueryParams } from './types/cars-query-params';

export function useCarsList(params: CarsQueryParams) {
  const { source, mode } = useCarsDataSource();
  const query = useEffectorResource({
    key: ['effector-atomic-design', 'cars', mode, params],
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
