import { useCarsDataSource } from '../../dataSource';
import { catalogModel, pickerModel } from '../../wrong-way-models';
import type { CarsQueryParams } from './types/cars-query-params';

export function useCarsList(
  params: CarsQueryParams,
  scope: 'catalog' | 'picker' = 'catalog',
) {
  const { source, mode } = useCarsDataSource();
  const query = (scope === 'picker' ? pickerModel : catalogModel).useResource({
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
