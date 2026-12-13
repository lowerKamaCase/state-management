import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useCarsDataSource } from '../../dataSource';
import type { CarsQueryParams } from './types/cars-query-params';

export function useCarsList(params: CarsQueryParams) {
  const { source, mode } = useCarsDataSource();
  const query = useQuery({
    queryKey: ['atomic-design-wrong-way', 'cars', mode, params],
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
