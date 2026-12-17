import { Button } from '../atoms/Button';
import { Input } from '../atoms/Input';
import { Select } from '../atoms/Select';
import type { CarListItem } from '../model/car/types/car-list-item';

interface CarSourcePickerProps {
  cars: readonly CarListItem[];
  selectedCar: CarListItem | null;
  search: string;
  page: number;
  totalPages: number;
  loading: boolean;
  error: string | null;
  disabled: boolean;
  onSearchChange: (value: string) => void;
  onSelect: (car: CarListItem | null) => void;
  onPageChange: (page: number) => void;
}

export function CarSourcePicker({
  cars,
  selectedCar,
  search,
  page,
  totalPages,
  loading,
  error,
  disabled,
  onSearchChange,
  onSelect,
  onPageChange,
}: CarSourcePickerProps) {
  const options =
    selectedCar &&
    !cars.some((car) => {
      return car.id === selectedCar.id;
    })
      ? [selectedCar, ...cars]
      : cars;

  return (
    <div className="field">
      <label htmlFor="atomic-car-source-search">Find existing car</label>
      <Input
        id="atomic-car-source-search"
        placeholder="Search brand or model"
        value={search}
        disabled={disabled}
        onChange={(event) => {
          onSearchChange(event.currentTarget.value);
        }}
      />
      {loading && <span className="text-dim">Loading cars...</span>}
      {error && <span className="error">{error}</span>}
      {!loading && !error && cars.length === 0 && (
        <span className="text-dim">No cars found</span>
      )}
      <label htmlFor="atomic-car-source">Start from existing car</label>
      <Select
        id="atomic-car-source"
        value={selectedCar?.id ?? ''}
        disabled={loading || disabled}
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
      </Select>
      <div className="group-between">
        <Button
          type="button"
          disabled={page <= 1 || loading || disabled}
          onClick={() => {
            onPageChange(page - 1);
          }}
        >
          Prev
        </Button>
        <span className="text-dim">
          Page {page} / {totalPages}
        </span>
        <Button
          type="button"
          disabled={page >= totalPages || loading || disabled}
          onClick={() => {
            onPageChange(page + 1);
          }}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
