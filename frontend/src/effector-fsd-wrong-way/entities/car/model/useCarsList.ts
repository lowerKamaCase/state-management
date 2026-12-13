import { catalogModel, pickerModel } from '../../../wrong-way-models';
import { useCarDataSource } from './dataSource';
import type { CarsQueryParams } from './types/cars-query-params';

export function useCarsList(
  params: CarsQueryParams,
  scope: 'catalog' | 'picker' = 'catalog',
) {
  const source = useCarDataSource();
  const query = (scope === 'picker' ? pickerModel : catalogModel).useResource({
    key: ['effector-fsd', 'cars', source.mode, params],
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
