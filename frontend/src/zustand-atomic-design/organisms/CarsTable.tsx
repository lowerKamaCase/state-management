import type { CarListItem } from '../model/car/types/car-list-item';
import type { CarSortField } from '../model/car/types/car-sort-field';
import type { SortOrder } from '../model/car/types/sort-order';
import { CarRowActions } from '../molecules/CarRowActions';
import { SortHeading } from '../molecules/SortHeading';

const COLUMNS: { key: CarSortField | null; label: string }[] = [
  { key: 'brand', label: 'Brand' },
  { key: null, label: 'Model' },
  { key: 'year', label: 'Year' },
  { key: 'price', label: 'Price' },
  { key: 'mileage', label: 'Mileage' },
  { key: null, label: 'Color' },
  { key: null, label: 'Body type' },
  { key: 'createdAt', label: 'Created' },
];

interface CarsTableProps {
  cars: readonly CarListItem[];
  isLoading: boolean;
  sortBy: CarSortField;
  order: SortOrder;
  onSortChange: (sortBy: CarSortField, order: SortOrder) => void;
  onOpenTasks: (car: CarListItem) => void;
  onEdit: (car: CarListItem) => void;
  onDelete: (car: CarListItem) => void;
}

export function CarsTable({
  cars,
  isLoading,
  sortBy,
  order,
  onSortChange,
  onOpenTasks,
  onEdit,
  onDelete,
}: CarsTableProps) {
  const changeSort = (key: CarSortField) => {
    onSortChange(key, key === sortBy && order === 'asc' ? 'desc' : 'asc');
  };

  return (
    <div className="table-wrap ad-table-wrap">
      {isLoading && <div className="loading-overlay">Loading…</div>}
      <table className="cars-table">
        <thead>
          <tr>
            {COLUMNS.map((column) => {
              const key = column.key;
              return key ? (
                <SortHeading
                  key={column.label}
                  label={column.label}
                  field={key}
                  sortBy={sortBy}
                  order={order}
                  onSortChange={changeSort}
                />
              ) : (
                <th key={column.label}>{column.label}</th>
              );
            })}
            <th>Preparation</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {cars.map((car) => {
            return (
              <tr key={car.id}>
                <td>{car.brand}</td>
                <td>{car.model}</td>
                <td>{car.year}</td>
                <td>${car.price.toLocaleString()}</td>
                <td>{car.mileage.toLocaleString()}</td>
                <td>{car.color}</td>
                <td>{car.bodyType}</td>
                <td>{new Date(car.createdAt).toLocaleDateString()}</td>
                <CarRowActions
                  car={car}
                  onOpenTasks={onOpenTasks}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              </tr>
            );
          })}
        </tbody>
      </table>
      {!isLoading && cars.length === 0 && (
        <p className="empty-text">No cars found</p>
      )}
    </div>
  );
}
