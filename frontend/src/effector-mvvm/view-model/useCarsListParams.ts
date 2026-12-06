import { useEffectorState } from '../../shared/lib/effector/useEffectorState';
import type { CarSortField } from '../slices/list-cars/model/types/car-sort-field';
import type { CarsFilters } from '../slices/list-cars/model/types/cars-filters';
import type { CarsQueryParams } from '../slices/list-cars/model/types/cars-query-params';
import type { SortOrder } from '../slices/list-cars/model/types/sort-order';

export function useCarsListParams() {
  const [params, setParams] = useEffectorState<CarsQueryParams>({
    filters: {},
    sortBy: 'createdAt',
    order: 'desc',
    page: 1,
    pageSize: 20,
  });

  return {
    ...params,
    queryParams: params,
    changeFilters: (patch: Partial<CarsFilters>) => {
      setParams((current) => {
        return {
          ...current,
          filters: { ...current.filters, ...patch },
          page: 1,
        };
      });
    },
    resetFilters: () => {
      setParams((current) => {
        return { ...current, filters: {}, page: 1 };
      });
    },
    changeSort: (sortBy: CarSortField, order: SortOrder) => {
      setParams((current) => {
        return { ...current, sortBy, order, page: 1 };
      });
    },
    changePage: (page: number) => {
      setParams((current) => {
        return { ...current, page };
      });
    },
    changePageSize: (pageSize: number) => {
      setParams((current) => {
        return { ...current, pageSize, page: 1 };
      });
    },
  };
}
