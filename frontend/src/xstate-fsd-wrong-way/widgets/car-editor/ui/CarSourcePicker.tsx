import { useId } from 'react';
import {
  useCarsList,
  useCarsListParams,
  type CarListItem,
} from '../../../entities/car';
import type { CarDataSource } from '../../../entities/car/model/dataSource';

interface CarSourcePickerProps {
  selectedCar: CarListItem | null;
  onSelect: (car: CarListItem | null) => void;
  disabled?: boolean;
  listCars: CarDataSource['listCars'];
  mode: CarDataSource['mode'];
}

export function CarSourcePicker({
  selectedCar,
  onSelect,
  disabled = false,
  listCars,
  mode,
}: CarSourcePickerProps) {
  const searchId = useId();
  const selectId = useId();
  const params = useCarsListParams();
  const list = useCarsList({
    params: params.queryParams,
    scope: 'picker',
    listCars: listCars,
    mode: mode,
  });
  const options =
    selectedCar &&
    !list.cars.some((car) => {
      return car.id === selectedCar.id;
    })
      ? [selectedCar, ...list.cars]
      : list.cars;
  const totalPages = Math.max(list.pagination?.totalPages ?? 1, 1);

  return (
    <div className="field">
      <label htmlFor={searchId}>Find existing car</label>
      <input
        id={searchId}
        placeholder="Search brand or model"
        value={params.filters.search ?? ''}
        disabled={disabled}
        onChange={(event) => {
          params.changeFilters({ search: event.currentTarget.value });
        }}
      />
      {list.isLoading && <span className="text-dim">Loading cars...</span>}
      {list.error && <span className="error">{list.error}</span>}
      {!list.isLoading && !list.error && list.cars.length === 0 && (
        <span className="text-dim">No cars found</span>
      )}
      <label htmlFor={selectId}>Start from existing car</label>
      <select
        id={selectId}
        value={selectedCar?.id ?? ''}
        disabled={list.isLoading || disabled}
        onChange={(event) => {
          onSelect(
            options.find((car) => {
              return car.id === event.currentTarget.value;
            }) ?? null,
          );
        }}
      >
        <option value="">Select a car to copy...</option>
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
          disabled={params.page <= 1 || list.isLoading || disabled}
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
          disabled={params.page >= totalPages || list.isLoading || disabled}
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
