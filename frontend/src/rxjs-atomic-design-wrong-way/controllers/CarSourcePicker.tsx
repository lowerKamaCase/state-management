import type { CarListItem } from '../model/car/types/car-list-item';
import { useCarsList } from '../model/car/useCarsList';
import { useCarsListParams } from '../model/car/useCarsListParams';
import { CarSourcePicker as CarSourcePickerOrganism } from '../organisms/CarSourcePicker';

interface CarSourcePickerProps {
  selectedCar: CarListItem | null;
  onSelect: (car: CarListItem | null) => void;
  disabled?: boolean;
}

export function CarSourcePicker({
  selectedCar,
  onSelect,
  disabled = false,
}: CarSourcePickerProps) {
  const params = useCarsListParams();
  const query = useCarsList(params.queryParams, 'picker');
  const totalPages = Math.max(query.pagination?.totalPages ?? 1, 1);
  return (
    <CarSourcePickerOrganism
      cars={query.cars}
      selectedCar={selectedCar}
      search={params.filters.search ?? ''}
      page={params.page}
      totalPages={totalPages}
      loading={query.isLoading}
      error={query.error}
      disabled={disabled}
      onSearchChange={(search) => {
        params.changeFilters({ search });
      }}
      onSelect={onSelect}
      onPageChange={params.changePage}
    />
  );
}
