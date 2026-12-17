import type { CarSortField } from './car-sort-field';
import type { CarsFilters } from './cars-filters';
import type { SortOrder } from './sort-order';

export interface CarsQueryParams {
  readonly filters: CarsFilters;
  readonly sortBy: CarSortField;
  readonly order: SortOrder;
  readonly page: number;
  readonly pageSize: number;
}
