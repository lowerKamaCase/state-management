import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useCarDataSource } from './dataSource';
import type { CarsQueryParams } from './types/cars-query-params';

export function useCarsList(params: CarsQueryParams) {
  const source = useCarDataSource();
  const query = useQuery({
    queryKey: ['fsd-wrong-way', 'cars', source.mode, params],
    queryFn: () => {
      return source.listCars(params);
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
