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

export type CarSortField = 'price' | 'year' | 'mileage' | 'createdAt' | 'brand';
export type SortOrder = 'asc' | 'desc';

export interface Car {
  id: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  color: string;
  bodyType: BodyType;
  createdAt: string;
  updatedAt: string;
}

export interface CarListItem extends Car {
  preparation: { done: number; total: number };
}

export type CreateCarInput = Pick<
  Car,
  'brand' | 'model' | 'year' | 'price' | 'mileage' | 'color' | 'bodyType'
>;
export type UpdateCarInput = Partial<CreateCarInput>;

export interface CarsFilters {
  brand?: string;
  bodyType?: BodyType;
  color?: string;
  minYear?: number;
  maxYear?: number;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
}

export interface CarsQueryParams {
  filters: CarsFilters;
  sortBy: CarSortField;
  order: SortOrder;
  page: number;
  pageSize: number;
}

export interface PaginatedCars {
  data: CarListItem[];
  meta: { page: number; pageSize: number; total: number; totalPages: number };
}

export type PreparationTaskStatus = 'OPEN' | 'DONE';

export interface PreparationTask {
  id: string;
  carId: string;
  title: string;
  status: PreparationTaskStatus;
  createdAt: string;
  updatedAt: string;
}

export function draftFromCar(car: Car): CreateCarInput {
  return {
    brand: car.brand,
    model: car.model,
    year: car.year,
    price: car.price,
    mileage: car.mileage,
    color: car.color,
    bodyType: car.bodyType,
  };
}

export function nextPreparationStatus(
  status: PreparationTaskStatus,
): PreparationTaskStatus {
  return status === 'DONE' ? 'OPEN' : 'DONE';
}
