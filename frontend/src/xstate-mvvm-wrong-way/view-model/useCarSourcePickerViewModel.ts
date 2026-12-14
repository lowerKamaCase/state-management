import type { MvvmDataSource } from '../data-source';
import { useCarsList } from '../slices/list-cars/model/useCarsList';
import { useCarsListParams } from './useCarsListParams';

export function useCarSourcePickerViewModel(
  source: Pick<MvvmDataSource, 'listCars' | 'mode'>,
) {
  const params = useCarsListParams();
  const list = useCarsList({
    params: params.queryParams,
    scope: 'picker',
    listCars: source.listCars,
    mode: source.mode,
  });

  return {
    cars: list.cars,
    loading: list.isLoading,
    error: list.error,
    search: params.filters.search ?? '',
    page: params.page,
    totalPages: list.pagination?.totalPages ?? 1,
    changeSearch: (search: string) => {
      params.changeFilters({ search });
    },
    changePage: params.changePage,
  };
}
