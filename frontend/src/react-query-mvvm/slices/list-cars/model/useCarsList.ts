import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useMvvmSource } from '../../../source-context';
import type { CarsQueryParams } from './types/cars-query-params';

export function useCarsList(params: CarsQueryParams) {
  const source = useMvvmSource();
  const query = useQuery({
    queryKey: ['mvvm', source.mode, 'cars', params],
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
