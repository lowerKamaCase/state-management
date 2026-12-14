import type { Car } from './types/car';
import type { CarsQueryParams } from './types/cars-query-params';
import type { CreateCarInput } from './types/create-car-input';
import type { PaginatedCars } from './types/paginated-cars';
import type { UpdateCarInput } from './types/update-car-input';

export interface CarDataSource {
  mode: 'http' | 'indexeddb';
  listCars: (params: CarsQueryParams) => Promise<PaginatedCars>;
  createCar: (input: CreateCarInput) => Promise<Car>;
  updateCar: (id: string, input: UpdateCarInput) => Promise<Car>;
  deleteCar: (id: string) => Promise<void>;
}
