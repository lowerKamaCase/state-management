import { keepPreviousData, useQuery } from '@tanstack/react-query';
import type { DataSourceMode } from '../../../data-source-mode/DataSourceMode';
import type { CarRepository } from '../../application/ports/CarRepository';
import type { CarsQueryParams } from '../../domain';

export function useCarsList(
  repository: CarRepository,
  source: DataSourceMode,
  params: CarsQueryParams,
) {
  const query = useQuery({
    queryKey: ['clean-architecture', 'cars', source, params],
    queryFn: () => {
      return repository.list(params);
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
