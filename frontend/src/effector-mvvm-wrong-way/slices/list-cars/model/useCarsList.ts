import type { MvvmDataSource } from '../../../data-source';
import { catalogModel, pickerModel } from '../../../wrong-way-models';
import type { CarsQueryParams } from './types/cars-query-params';

export function useCarsList(args: {
  params: CarsQueryParams;
  listCars: MvvmDataSource['listCars'];
  mode: MvvmDataSource['mode'];
  scope?: 'catalog' | 'picker';
}) {
  const listCars = args.listCars;
  const mode = args.mode;
  const params = args.params;
  const scope = args.scope ?? 'catalog';

  const q = (scope === 'picker' ? pickerModel : catalogModel).useResource({
    key: ['effector-mvvm-wrong-way', 'cars', mode, params],
    load: () => {
      return listCars(params);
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
