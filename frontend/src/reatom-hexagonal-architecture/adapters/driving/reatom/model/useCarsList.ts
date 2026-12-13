import type { DataSourceMode } from '../../../../../data-source-mode/DataSourceMode';
import { useReatomResource } from '../../../../../shared/lib/reatom/useReatomResource';
import type { ForBrowsingCars } from '../../../../hexagon/application/ports';
import type { CarsQueryParams } from '../../../../hexagon/domain';

export function useCarsList(
  listCars: ForBrowsingCars['listCars'],
  source: DataSourceMode,
  params: CarsQueryParams,
) {
  const query = useReatomResource({
    key: ['reatom-hexagonal-architecture', 'cars', source, params],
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
