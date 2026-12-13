import { useState } from 'react';
import type { DataSourceMode } from '../../../../../data-source-mode/DataSourceMode';
import type { ForBrowsingCars } from '../../../../hexagon/application/ports';
import type { CarListItem, CarsQueryParams } from '../../../../hexagon/domain';
import { useCarsList } from '../model/useCarsList';

interface CarSourcePickerProps {
  source: DataSourceMode;
  listCars: ForBrowsingCars['listCars'];
  selectedCar: CarListItem | null;
  onSelect: (car: CarListItem | null) => void;
  disabled?: boolean;
}

export function CarSourcePicker({
  source,
  listCars,
  selectedCar,
  onSelect,
  disabled = false,
}: CarSourcePickerProps) {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const params: CarsQueryParams = {
    filters: { search: search || undefined },
    sortBy: 'brand',
    order: 'asc',
    page,
    pageSize: 20,
  };
  const list = useCarsList(listCars, source, params, 'picker');
  const selectedIsOnPage = selectedCar
    ? list.cars.some((car) => {
        return car.id === selectedCar.id;
      })
    : false;

  return (
    <div className="field">
      <label htmlFor="car-creator-picker">
        Copy from existing car (optional)
      </label>
      <input
        aria-label="Search cars by brand or model"
        placeholder="Search brand or model"
        value={search}
        disabled={disabled}
        onChange={(event) => {
          setSearch(event.currentTarget.value);
          setPage(1);
        }}
      />
      {list.error && <span className="error">{list.error}</span>}
      {!list.error && list.isLoading && <span>Loading cars…</span>}
      {!list.error && !list.isLoading && list.cars.length === 0 && (
        <span>No cars found.</span>
      )}
      <select
        id="car-creator-picker"
        value={selectedCar?.id ?? ''}
        disabled={list.isLoading || disabled}
        onChange={(event) => {
          const car = list.cars.find((item) => {
            return item.id === event.currentTarget.value;
          });
          onSelect(
            car ??
              (selectedCar?.id === event.currentTarget.value
                ? selectedCar
                : null),
          );
        }}
      >
        <option value="">Start with blank form</option>
        {selectedCar && !selectedIsOnPage && (
          <option value={selectedCar.id}>
            {selectedCar.brand} {selectedCar.model} ({selectedCar.year})
          </option>
        )}
        {list.cars.map((car) => {
          return (
            <option key={car.id} value={car.id}>
              {car.brand} {car.model} ({car.year})
            </option>
          );
        })}
      </select>
      <div className="group-between" style={{ marginTop: 8 }}>
        <button
          type="button"
          className="btn btn-default"
          disabled={page <= 1 || list.isLoading || disabled}
          onClick={() => {
            setPage((current) => {
              return current - 1;
            });
          }}
        >
          Previous
        </button>
        <span>Page {list.pagination?.page ?? page}</span>
        <button
          type="button"
          className="btn btn-default"
          disabled={
            list.isLoading ||
            disabled ||
            (list.pagination
              ? page >= list.pagination.totalPages
              : list.cars.length === 0)
          }
          onClick={() => {
            setPage((current) => {
              return current + 1;
            });
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
}
