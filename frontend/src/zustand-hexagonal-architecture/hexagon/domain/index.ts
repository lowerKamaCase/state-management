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

export interface CarListItem extends Car {
  readonly preparation: { readonly done: number; readonly total: number };
}

export type CreateCarInput = Pick<
  Car,
  'brand' | 'model' | 'year' | 'price' | 'mileage' | 'color' | 'bodyType'
>;
export type UpdateCarInput = Partial<CreateCarInput>;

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

export interface CarsQueryParams {
  readonly filters: CarsFilters;
  readonly sortBy: CarSortField;
  readonly order: SortOrder;
  readonly page: number;
  readonly pageSize: number;
}

export interface PaginatedCars {
  readonly data: readonly CarListItem[];
  readonly meta: {
    readonly page: number;
    readonly pageSize: number;
    readonly total: number;
    readonly totalPages: number;
  };
}

export type PreparationTaskStatus = 'OPEN' | 'DONE';

export interface PreparationTask {
  readonly id: string;
  readonly carId: string;
  readonly title: string;
  readonly status: PreparationTaskStatus;
  readonly createdAt: string;
  readonly updatedAt: string;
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
