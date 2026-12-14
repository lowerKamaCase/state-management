import type { CarListItem } from '../../../catalog/model/types/car-list-item';
import { useCarsList } from '../../../catalog/model/useCarsList';
import { useCarsListParams } from '../../../catalog/model/useCarsListParams';
import type { DddDataSource } from '../../../data-source';

interface CarSourcePickerProps {
  selectedCar: CarListItem | null;
  onSelect: (car: CarListItem | null) => void;
  disabled?: boolean;
  listCars: DddDataSource['listCars'];
  mode: DddDataSource['mode'];
}

export function CarSourcePicker({
  selectedCar,
  onSelect,
  disabled = false,
  listCars,
  mode,
}: CarSourcePickerProps) {
  const params = useCarsListParams();
  const picker = useCarsList({
    params: params.queryParams,
    listCars: listCars,
    mode: mode,
  });
  const options =
    selectedCar &&
    !picker.cars.some((car) => {
      return car.id === selectedCar.id;
    })
      ? [selectedCar, ...picker.cars]
      : picker.cars;
  const totalPages = Math.max(picker.pagination?.totalPages ?? 1, 1);

  return (
    <div className="field">
      <label htmlFor="xstate-ddd-car-search">Find existing car</label>
      <input
        id="xstate-ddd-car-search"
        placeholder="Search brand or model"
        value={params.filters.search ?? ''}
        disabled={disabled}
        onChange={(event) => {
          params.changeFilters({ search: event.currentTarget.value });
        }}
      />
      {picker.isLoading && <span className="text-dim">Loading cars…</span>}
      {picker.error && <span className="error">{picker.error}</span>}
      {!picker.isLoading && !picker.error && picker.cars.length === 0 && (
        <span className="text-dim">No cars found</span>
      )}
      <label htmlFor="xstate-ddd-car-picker">Start from existing car</label>
      <select
        id="xstate-ddd-car-picker"
        value={selectedCar?.id ?? ''}
        disabled={picker.isLoading || disabled}
        onChange={(event) => {
          onSelect(
            options.find((car) => {
              return car.id === event.currentTarget.value;
            }) ?? null,
          );
        }}
      >
        <option value="">Select a car to copy…</option>
        {options.map((car) => {
          return (
            <option key={car.id} value={car.id}>
              {car.brand} {car.model} ({car.year})
            </option>
          );
        })}
      </select>
      <div className="group-between">
        <button
          type="button"
          disabled={params.page <= 1 || picker.isLoading || disabled}
          onClick={() => {
            params.changePage(params.page - 1);
          }}
        >
          Prev
        </button>
        <span className="text-dim">
          Page {params.page} / {totalPages}
        </span>
        <button
          type="button"
          disabled={params.page >= totalPages || picker.isLoading || disabled}
          onClick={() => {
            params.changePage(params.page + 1);
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
}
