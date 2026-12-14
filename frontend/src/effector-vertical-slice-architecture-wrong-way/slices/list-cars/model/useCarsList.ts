import type { VerticalSliceDataSource } from '../../../common/data-source';
import { catalogModel, pickerModel } from '../../../wrong-way-models';
import type { CarsQueryParams } from './types/cars-query-params';

export function useCarsList(args: {
  params: CarsQueryParams;
  listCars: VerticalSliceDataSource['listCars'];
  mode: VerticalSliceDataSource['mode'];
  picker?: boolean;
}) {
  const listCars = args.listCars;
  const mode = args.mode;
  const params = args.params;
  const picker = args.picker ?? false;

  const query = (picker ? pickerModel : catalogModel).useResource({
    key: ['effector-vertical-slice', 'cars', mode, params],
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
