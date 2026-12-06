import type { DataSourceMode } from '../../../data-source-mode/DataSourceMode';
import { useXstateResource } from '../../../shared/lib/xstate/useXstateResource';
import type { CarRepository } from '../../application/ports/CarRepository';
import type { CarsQueryParams } from '../../domain';

export function useCarsList(
  repository: CarRepository,
  source: DataSourceMode,
  params: CarsQueryParams,
) {
  const query = useXstateResource({
    key: ['xstate-clean-architecture', 'cars', source, params],
    load: () => {
      return repository.list(params);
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
