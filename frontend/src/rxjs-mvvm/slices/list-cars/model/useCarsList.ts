import { useRxjsResource } from '../../../../shared/lib/rxjs/useRxjsResource';
import type { MvvmDataSource } from '../../../data-source';
import type { CarsQueryParams } from './types/cars-query-params';

export function useCarsList(args: {
  params: CarsQueryParams;
  listCars: MvvmDataSource['listCars'];
  mode: MvvmDataSource['mode'];
}) {
  const listCars = args.listCars;
  const mode = args.mode;
  const params = args.params;

  const query = useRxjsResource({
    key: ['rxjs-mvvm', mode, 'cars', params],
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
