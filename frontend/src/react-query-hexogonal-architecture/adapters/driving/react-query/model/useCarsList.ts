import { keepPreviousData, useQuery } from '@tanstack/react-query';
import type { DataSourceMode } from '../../../../../data-source-mode/DataSourceMode';
import type { ForBrowsingCars } from '../../../../hexagon/application/ports';
import type { CarsQueryParams } from '../../../../hexagon/domain';

export function useCarsList(
  browsing: ForBrowsingCars,
  source: DataSourceMode,
  params: CarsQueryParams,
) {
  const query = useQuery({
    queryKey: ['hexogonal-architecture', 'cars', source, params],
    queryFn: () => {
      return browsing.listCars(params);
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
