import { keepPreviousData, useQuery } from '@tanstack/react-query';
import type { DataSourceMode } from '../../../data-source-mode/DataSourceMode';
import type { CarRepository } from '../../application/ports/CarRepository';
import type { CarsQueryParams } from '../../domain';

export function useCarsList(
  listCars: CarRepository['list'],
  source: DataSourceMode,
  params: CarsQueryParams,
) {
  const query = useQuery({
    queryKey: ['clean-architecture-wrong-way', 'cars', source, params],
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
