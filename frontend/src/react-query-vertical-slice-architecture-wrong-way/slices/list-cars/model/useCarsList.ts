import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useVerticalSliceDataSource } from '../../../common/data-source';
import type { CarsQueryParams } from './types/cars-query-params';

export function useCarsList(params: CarsQueryParams) {
  const { mode, listCars } = useVerticalSliceDataSource();
  const query = useQuery({
    queryKey: ['vertical-slice-wrong-way', 'cars', mode, params],
    queryFn: () => {
      return listCars(params);
    },
    placeholderData: keepPreviousData,
  });
  return {
    cars: query.data?.data ?? [],
    pagination: query.data?.meta,
    isLoading: query.isLoading || query.isFetching,
    error: query.error?.message ?? null,
    refetch: query.refetch,
  };
}
