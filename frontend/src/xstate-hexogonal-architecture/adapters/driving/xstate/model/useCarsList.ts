import type { DataSourceMode } from '../../../../../data-source-mode/DataSourceMode';
import { useXstateResource } from '../../../../../shared/lib/xstate/useXstateResource';
import type { ForBrowsingCars } from '../../../../hexagon/application/ports';
import type { CarsQueryParams } from '../../../../hexagon/domain';

export function useCarsList(
  browsing: ForBrowsingCars,
  source: DataSourceMode,
  params: CarsQueryParams,
) {
  const query = useXstateResource({
    key: ['xstate-hexogonal-architecture', 'cars', source, params],
    load: () => {
      return browsing.listCars(params);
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
