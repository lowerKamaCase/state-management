import { useId } from 'react';
import type { CarListItem } from '../slices/list-cars/model/types/car-list-item';

interface CarSourcePickerProps {
  cars: readonly CarListItem[];
  loading: boolean;
  error: string | null;
  search: string;
  page: number;
  totalPages: number;
  selectedCar: CarListItem | null;
  disabled: boolean;
  onSearchChange: (value: string) => void;
  onPageChange: (page: number) => void;
  onSelect: (car: CarListItem | null) => void;
}

export function CarSourcePicker({
  cars,
  loading,
  error,
  search,
  page,
  totalPages,
  selectedCar,
  disabled,
  onSearchChange,
  onPageChange,
  onSelect,
}: CarSourcePickerProps) {
  const searchId = useId();
  const selectId = useId();
  const selectedCarInResults = cars.some((car) => {
    return car.id === selectedCar?.id;
  });

  return (
    <div className="field">
      <label htmlFor={searchId}>Find existing car</label>
      <input
        id={searchId}
        placeholder="Search brand or model"
        value={search}
        disabled={disabled}
        onChange={(event) => {
          onSearchChange(event.currentTarget.value);
        }}
      />
      {loading && <span className="text-dim">Loading carsвЂ¦</span>}
      {error && <span className="error">{error}</span>}
      {!loading && !error && cars.length === 0 && (
        <span className="text-dim">No cars found</span>
      )}
      <label htmlFor={selectId}>Start from existing car</label>
      <select
        id={selectId}
        value={selectedCar?.id ?? ''}
        disabled={loading || disabled}
        onChange={(event) => {
          const id = event.currentTarget.value;
          const car =
            cars.find((item) => {
              return item.id === id;
            }) ?? (selectedCar?.id === id ? selectedCar : null);
          onSelect(car);
        }}
      >
        <option value="">Select a car to copyвЂ¦</option>
        {selectedCar && !selectedCarInResults && (
          <option value={selectedCar.id}>
            {selectedCar.brand} {selectedCar.model} ({selectedCar.year})
          </option>
        )}
        {cars.map((car) => {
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
          disabled={page <= 1 || loading || disabled}
          onClick={() => {
            onPageChange(page - 1);
          }}
        >
          Prev
        </button>
        <span className="text-dim">
          Page {page} / {Math.max(totalPages, 1)}
        </span>
        <button
          type="button"
          disabled={page >= totalPages || loading || disabled}
          onClick={() => {
            onPageChange(page + 1);
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
}
