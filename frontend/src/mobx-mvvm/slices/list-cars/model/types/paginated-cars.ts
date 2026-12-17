import type { CarListItem } from './car-list-item';

export interface PaginatedCars {
  readonly data: readonly CarListItem[];
  readonly meta: {
    readonly page: number;
    readonly pageSize: number;
    readonly total: number;
    readonly totalPages: number;
  };
}
