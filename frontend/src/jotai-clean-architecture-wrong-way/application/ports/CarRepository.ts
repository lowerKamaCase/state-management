import type {
  Car,
  CarsQueryParams,
  CreateCarInput,
  PaginatedCars,
  UpdateCarInput,
} from '../../domain';

export interface CarRepository {
  list: (params: CarsQueryParams) => Promise<PaginatedCars>;
  create: (input: CreateCarInput) => Promise<Car>;
  update: (id: string, input: UpdateCarInput) => Promise<Car>;
  remove: (id: string) => Promise<void>;
}
