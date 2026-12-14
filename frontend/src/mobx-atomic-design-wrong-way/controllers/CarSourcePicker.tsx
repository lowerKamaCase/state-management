import type { CarsDataSourceSelection } from '../dataSource';
import type { CarListItem } from '../model/car/types/car-list-item';
import { useCarsList } from '../model/car/useCarsList';
import { useCarsListParams } from '../model/car/useCarsListParams';
import { CarSourcePicker as CarSourcePickerOrganism } from '../organisms/CarSourcePicker';

interface CarSourcePickerProps {
  selectedCar: CarListItem | null;
  onSelect: (car: CarListItem | null) => void;
  disabled?: boolean;
  listCars: CarsDataSourceSelection['source']['listCars'];
  mode: CarsDataSourceSelection['mode'];
}

export function CarSourcePicker({
  selectedCar,
  onSelect,
  disabled = false,
  listCars,
  mode,
}: CarSourcePickerProps) {
  const params = useCarsListParams();
  const query = useCarsList({
    params: params.queryParams,
    scope: 'picker',
    listCars: listCars,
    mode: mode,
  });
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
