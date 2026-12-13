import { useCarsList } from '../slices/list-cars/model/useCarsList';
import { useCarsListParams } from './useCarsListParams';

export function useCarSourcePickerViewModel() {
  const params = useCarsListParams();
  const list = useCarsList(params.queryParams, 'picker');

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
