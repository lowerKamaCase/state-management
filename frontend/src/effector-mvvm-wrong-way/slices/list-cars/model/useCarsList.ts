import { useMvvmSource } from '../../../source-context';
import { catalogModel, pickerModel } from '../../../wrong-way-models';
import type { CarsQueryParams } from './types/cars-query-params';

export function useCarsList(
  params: CarsQueryParams,
  scope: 'catalog' | 'picker' = 'catalog',
) {
  const source = useMvvmSource();
  const q = (scope === 'picker' ? pickerModel : catalogModel).useResource({
    key: ['effector-mvvm-wrong-way', 'cars', source.mode, params],
    load: () => {
      return source.listCars(params);
    },
  });
  return {
    cars: q.data?.data ?? [],
    pagination: q.data?.meta,
    isLoading: q.isLoading || q.isFetching,
    error: q.error,
    refetch: q.refetch,
  };
}
