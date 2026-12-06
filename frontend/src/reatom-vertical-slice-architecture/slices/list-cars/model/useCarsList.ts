import { useReatomResource } from '../../../../shared/lib/reatom/useReatomResource';
import { useVerticalSliceDataSource } from '../../../common/data-source';
import type { CarsQueryParams } from './types/cars-query-params';

export function useCarsList(params: CarsQueryParams) {
  const { mode, listCars } = useVerticalSliceDataSource();
  const query = useReatomResource({
    key: ['reatom-vertical-slice', 'cars', mode, params],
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
