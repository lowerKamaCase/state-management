import { useZustandResource } from '../../../../shared/lib/zustand/useZustandResource';
import type { CarDataSource } from './dataSource';
import type { CarsQueryParams } from './types/cars-query-params';

export function useCarsList(args: {
  params: CarsQueryParams;
  listCars: CarDataSource['listCars'];
  mode: CarDataSource['mode'];
}) {
  const listCars = args.listCars;
  const mode = args.mode;
  const params = args.params;

  const query = useZustandResource({
    key: ['zustand-fsd', 'cars', mode, params],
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
