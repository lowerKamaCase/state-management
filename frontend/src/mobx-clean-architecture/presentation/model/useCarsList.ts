import type { DataSourceMode } from '../../../data-source-mode/DataSourceMode';
import { useMobxResource } from '../../../shared/lib/mobx/useMobxResource';
import type { CarRepository } from '../../application/ports/CarRepository';
import type { CarsQueryParams } from '../../domain';

export function useCarsList(
  listCars: CarRepository['list'],
  source: DataSourceMode,
  params: CarsQueryParams,
) {
  const query = useMobxResource({
    key: ['mobx-clean-architecture', 'cars', source, params],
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
