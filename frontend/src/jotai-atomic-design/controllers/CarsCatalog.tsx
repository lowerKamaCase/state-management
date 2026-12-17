import type { CarListItem } from '../model/car/types/car-list-item';
import type { CarSortField } from '../model/car/types/car-sort-field';
import type { CarsFilters as CarsFiltersType } from '../model/car/types/cars-filters';
import type { SortOrder } from '../model/car/types/sort-order';
import { CarsFilters } from '../organisms/CarsFilters';
import { CarsPagination } from '../organisms/CarsPagination';
import { CarsTable } from '../organisms/CarsTable';

interface CarsCatalogProps {
  cars: readonly CarListItem[];
  loading: boolean;
  filters: CarsFiltersType;
  onFiltersChange: (patch: Partial<CarsFiltersType>) => void;
  onFiltersReset: () => void;
  sortBy: CarSortField;
  order: SortOrder;
  onSortChange: (sortBy: CarSortField, order: SortOrder) => void;
  pagination?: { total: number; totalPages: number };
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
  onOpenTasks: (car: CarListItem) => void;
  onEdit: (car: CarListItem) => void;
  onDelete: (car: CarListItem) => void;
}

export function CarsCatalog({
  cars,
  loading,
  filters,
  onFiltersChange,
  onFiltersReset,
  sortBy,
  order,
  onSortChange,
  pagination,
  page,
  pageSize,
  onPageChange,
  onPageSizeChange,
  onOpenTasks,
  onEdit,
  onDelete,
}: CarsCatalogProps) {
  return (
    <>
      <CarsFilters
        filters={filters}
        onChange={onFiltersChange}
        onReset={onFiltersReset}
      />
      <CarsTable
        cars={cars}
        isLoading={loading}
        sortBy={sortBy}
        order={order}
        onSortChange={onSortChange}
        onOpenTasks={onOpenTasks}
        onEdit={onEdit}
        onDelete={onDelete}
      />
      <CarsPagination
        pagination={pagination}
        page={page}
        pageSize={pageSize}
        onPageChange={onPageChange}
        onPageSizeChange={onPageSizeChange}
      />
    </>
  );
}
