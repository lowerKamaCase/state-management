import {
  useDataSourceMode,
  type DataSourceMode,
} from '../data-source-mode/DataSourceMode';
import * as indexedDb from '../data-sources/indexed-db';
import * as httpCars from './api/cars';
import * as httpTasks from './api/tasks';
import type { Car } from './model/car/types/car';
import type { CarsQueryParams } from './model/car/types/cars-query-params';
import type { CreateCarInput } from './model/car/types/create-car-input';
import type { PaginatedCars } from './model/car/types/paginated-cars';
import type { UpdateCarInput } from './model/car/types/update-car-input';
import type { PreparationTask } from './model/preparation-task/types/preparation-task';
import type { PreparationTaskStatus } from './model/preparation-task/types/preparation-task-status';

export interface CarsDataSource {
  listCars: (params: CarsQueryParams) => Promise<PaginatedCars>;
  createCar: (input: CreateCarInput) => Promise<Car>;
  updateCar: (id: string, input: UpdateCarInput) => Promise<Car>;
  deleteCar: (id: string) => Promise<void>;
  listTasks: (carId: string) => Promise<readonly PreparationTask[]>;
  addTask: (carId: string, title: string) => Promise<PreparationTask>;
  setTaskStatus: (
    carId: string,
    taskId: string,
    status: PreparationTaskStatus,
  ) => Promise<PreparationTask>;
}

const indexedDbSource: CarsDataSource = {
  listCars: (params) => {
    return indexedDb.listCars(params);
  },
  createCar: indexedDb.createCar,
  updateCar: indexedDb.updateCar,
  deleteCar: indexedDb.deleteCar,
  listTasks: async (carId) => {
    return (await indexedDb.listTasks(carId)) as readonly PreparationTask[];
  },
  addTask: async (carId, title) => {
    return (await indexedDb.addTask(carId, title)) as PreparationTask;
  },
  setTaskStatus: async (carId, taskId, status) => {
    return (await indexedDb.setTaskStatus(
      carId,
      taskId,
      status,
    )) as PreparationTask;
  },
};

const httpSource: CarsDataSource = {
  listCars: httpCars.getCars,
  createCar: httpCars.createCar,
  updateCar: httpCars.updateCar,
  deleteCar: httpCars.deleteCar,
  listTasks: httpTasks.getPreparationTasks,
  addTask: httpTasks.addPreparationTask,
  setTaskStatus: httpTasks.setPreparationTaskStatus,
};

export interface CarsDataSourceSelection {
  source: CarsDataSource;
  mode: DataSourceMode;
}

export function useCarsDataSource(): CarsDataSourceSelection {
  const { mode } = useDataSourceMode();
  return { source: mode === 'indexeddb' ? indexedDbSource : httpSource, mode };
}
