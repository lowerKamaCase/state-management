import { useMobxResource } from '../../../../shared/lib/mobx/useMobxResource';
import { useMvvmSource } from '../../../source-context';
import type { CarsQueryParams } from './types/cars-query-params';

export function useCarsList(params: CarsQueryParams) {
  const source = useMvvmSource();
  const query = useMobxResource({
    key: ['mobx-mvvm', source.mode, 'cars', params],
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
