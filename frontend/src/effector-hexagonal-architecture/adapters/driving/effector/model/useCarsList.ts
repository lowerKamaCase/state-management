import type { DataSourceMode } from '../../../../../data-source-mode/DataSourceMode';
import { useEffectorResource } from '../../../../../shared/lib/effector/useEffectorResource';
import type { ForBrowsingCars } from '../../../../hexagon/application/ports';
import type { CarsQueryParams } from '../../../../hexagon/domain';

export function useCarsList(
  listCars: ForBrowsingCars['listCars'],
  source: DataSourceMode,
  params: CarsQueryParams,
) {
  const query = useEffectorResource({
    key: ['effector-hexagonal-architecture', 'cars', source, params],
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
