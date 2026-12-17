export type BodyType =
  | 'SEDAN'
  | 'SUV'
  | 'HATCHBACK'
  | 'COUPE'
  | 'WAGON'
  | 'PICKUP'
  | 'VAN'
  | 'CONVERTIBLE';

export const BODY_TYPES: BodyType[] = [
  'SEDAN',
  'SUV',
  'HATCHBACK',
  'COUPE',
  'WAGON',
  'PICKUP',
  'VAN',
  'CONVERTIBLE',
];

export interface Car {
  readonly id: string;
  readonly brand: string;
  readonly model: string;
  readonly year: number;
  readonly price: number;
  readonly mileage: number;
  readonly color: string;
  readonly bodyType: BodyType;
  readonly createdAt: string;
  readonly updatedAt: string;
}

export type CarSortField = 'price' | 'year' | 'mileage' | 'createdAt' | 'brand';
export type SortOrder = 'asc' | 'desc';

export const SORT_FIELDS: CarSortField[] = [
  'price',
  'year',
  'mileage',
  'createdAt',
  'brand',
];

export interface CarsFilters {
  readonly brand?: string;
  readonly bodyType?: BodyType;
  readonly color?: string;
  readonly minYear?: number;
  readonly maxYear?: number;
  readonly minPrice?: number;
  readonly maxPrice?: number;
  readonly search?: string;
}

export interface CarsSort {
  readonly sortBy: CarSortField;
  readonly order: SortOrder;
}

export interface CarsPage {
  readonly page: number;
  readonly pageSize: number;
}

export interface CarsQueryParams extends CarsFilters, CarsSort, CarsPage {}

export interface PaginatedMeta {
  readonly page: number;
  readonly pageSize: number;
  readonly total: number;
  readonly totalPages: number;
}

export interface PaginatedCars {
  readonly data: readonly Car[];
  readonly meta: PaginatedMeta;
}

export type CreateCarInput = Omit<Car, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdateCarInput = Partial<CreateCarInput>;

export const DEFAULT_FILTERS: CarsFilters = {};
export const DEFAULT_SORT: CarsSort = { sortBy: 'createdAt', order: 'desc' };
export const DEFAULT_PAGE: CarsPage = { page: 1, pageSize: 20 };

export const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];
