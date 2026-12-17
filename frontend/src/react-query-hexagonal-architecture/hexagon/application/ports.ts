import type {
  Car,
  CarsQueryParams,
  CreateCarInput,
  PaginatedCars,
  PreparationTask,
  PreparationTaskStatus,
  UpdateCarInput,
} from '../domain/index.ts';

// Driven ports: the application defines the capabilities it needs from storage.
export interface CarCatalogReader {
  readonly list: (params: CarsQueryParams) => Promise<PaginatedCars>;
}

export interface CarRepository {
  readonly create: (input: CreateCarInput) => Promise<Car>;
  readonly update: (id: string, input: UpdateCarInput) => Promise<Car>;
  readonly remove: (id: string) => Promise<void>;
}

export interface PreparationTaskRepository {
  readonly list: (carId: string) => Promise<readonly PreparationTask[]>;
  readonly add: (carId: string, title: string) => Promise<PreparationTask>;
  readonly setStatus: (
    carId: string,
    taskId: string,
    status: PreparationTaskStatus,
  ) => Promise<PreparationTask>;
}

// Driving ports: React Query and tests call these application capabilities.
export interface ForBrowsingCars {
  readonly listCars: (params: CarsQueryParams) => Promise<PaginatedCars>;
}

export interface ForEditingCars {
  readonly createCar: (input: CreateCarInput) => Promise<Car>;
  readonly updateCar: (id: string, input: UpdateCarInput) => Promise<Car>;
  readonly deleteCar: (id: string) => Promise<void>;
  readonly createDraftFrom: (car: Car) => CreateCarInput;
}

export interface ForPreparingCars {
  readonly listTasks: (carId: string) => Promise<readonly PreparationTask[]>;
  readonly addTask: (carId: string, title: string) => Promise<PreparationTask>;
  readonly toggleTaskStatus: (
    task: PreparationTask,
  ) => Promise<PreparationTask>;
}
