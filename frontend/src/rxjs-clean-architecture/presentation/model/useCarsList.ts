import type { DataSourceMode } from '../../../data-source-mode/DataSourceMode';
import { useRxjsResource } from '../../../shared/lib/rxjs/useRxjsResource';
import type { CarRepository } from '../../application/ports/CarRepository';
import type { CarsQueryParams } from '../../domain';

export function useCarsList(
  listCars: CarRepository['list'],
  source: DataSourceMode,
  params: CarsQueryParams,
) {
  const query = useRxjsResource({
    key: ['rxjs-clean-architecture', 'cars', source, params],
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
