import { useVerticalSliceDataSource } from '../../../common/data-source';
import { catalogModel, pickerModel } from '../../../wrong-way-models';
import type { CarsQueryParams } from './types/cars-query-params';

export function useCarsList(params: CarsQueryParams, picker = false) {
  const { mode, listCars } = useVerticalSliceDataSource();
  const query = (picker ? pickerModel : catalogModel).useResource({
    key: ['effector-vertical-slice', 'cars', mode, params],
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
