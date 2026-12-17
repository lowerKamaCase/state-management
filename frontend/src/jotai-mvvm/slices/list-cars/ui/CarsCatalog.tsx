import type { CarListItem, CarSortField, SortOrder } from '../model/types';
import { CarsFilters, type CarsFiltersControls } from './CarsFilters';
import { CarsPagination } from './CarsPagination';
import { CarsTable } from './CarsTable';
import './catalog.css';

interface CarsCatalogProps {
  cars: readonly CarListItem[];
  loading: boolean;
  filtersControls: CarsFiltersControls;
  sortBy: CarSortField;
  order: SortOrder;
  onSortChange: (sortBy: CarSortField) => void;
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
  filtersControls,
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
      <CarsFilters controls={filtersControls} />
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
