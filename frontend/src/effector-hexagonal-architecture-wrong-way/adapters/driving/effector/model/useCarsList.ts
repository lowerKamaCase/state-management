import type { DataSourceMode } from '../../../../../data-source-mode/DataSourceMode';
import type { ForBrowsingCars } from '../../../../hexagon/application/ports';
import type { CarsQueryParams } from '../../../../hexagon/domain';
import { catalogModel, pickerModel } from '../../../../wrong-way-models';

export function useCarsList(
  listCars: ForBrowsingCars['listCars'],
  source: DataSourceMode,
  params: CarsQueryParams,
  scope: 'catalog' | 'picker' = 'catalog',
) {
  const query = (scope === 'picker' ? pickerModel : catalogModel).useResource({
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
