import { useEffectorResource } from '../../../../shared/lib/effector/useEffectorResource';
import { useVerticalSliceDataSource } from '../../../common/data-source';
import type { CarsQueryParams } from './types/cars-query-params';

export function useCarsList(params: CarsQueryParams) {
  const { mode, listCars } = useVerticalSliceDataSource();
  const query = useEffectorResource({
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
