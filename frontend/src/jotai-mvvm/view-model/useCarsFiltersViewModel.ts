import type { CarsFilters } from '../slices/list-cars/model/types/cars-filters';
import { useDebouncedFilter } from './useDebouncedFilter';

export function useCarsFiltersViewModel(
  filters: CarsFilters,
  onChange: (patch: Partial<CarsFilters>) => void,
  onReset: () => void,
) {
  const brand = useDebouncedFilter(filters.brand ?? '', 300, (value) => {
    onChange({ brand: value || undefined });
  });
  const color = useDebouncedFilter(filters.color ?? '', 300, (value) => {
    onChange({ color: value || undefined });
  });
  const search = useDebouncedFilter(filters.search ?? '', 300, (value) => {
    onChange({ search: value || undefined });
  });

  const reset = () => {
    brand.reset();
    color.reset();
    search.reset();
    onReset();
  };

  return { filters, brand, color, search, change: onChange, reset };
}
