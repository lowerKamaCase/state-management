import type { DataSourceMode } from '../../../data-source-mode/DataSourceMode';
import { createStaticMobxResource } from '../../../shared/lib/wrong-way/createStaticMobxResource';
import type { CarRepository } from '../../application/ports/CarRepository';
import type { CarsQueryParams, PaginatedCars } from '../../domain';

export const catalogModel = createStaticMobxResource<PaginatedCars>();
export const pickerModel = createStaticMobxResource<PaginatedCars>();

export function useCarsList(
  listCars: CarRepository['list'],
  source: DataSourceMode,
  params: CarsQueryParams,
  resource = catalogModel,
) {
  const query = resource.useResource({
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
