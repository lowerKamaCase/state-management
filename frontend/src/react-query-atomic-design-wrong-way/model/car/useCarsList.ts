import { keepPreviousData, useQuery } from '@tanstack/react-query';
import type { CarsDataSource } from '../../dataSource';
import type { CarsQueryParams } from './types/cars-query-params';

export function useCarsList(args: {
  params: CarsQueryParams;
  listCars: CarsDataSource['listCars'];
  mode: 'http' | 'indexeddb';
}) {
  const listCars = args.listCars;
  const mode = args.mode;
  const params = args.params;

  const query = useQuery({
    queryKey: ['atomic-design-wrong-way', 'cars', mode, params],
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
