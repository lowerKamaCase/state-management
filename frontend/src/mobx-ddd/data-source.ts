import { useDataSourceMode } from '../data-source-mode/DataSourceMode';
import * as indexed from '../data-sources/indexed-db';
import { createCar } from './car/create/api/createCar';
import { deleteCar } from './car/delete/api/deleteCar';
import type { Car, CreateCarInput, UpdateCarInput } from './car/domain';
import { updateCar } from './car/update/api/updateCar';
import { getCars } from './catalog/api/cars';
import type { CarsQueryParams } from './catalog/model/types/cars-query-params';
import type { PaginatedCars } from './catalog/model/types/paginated-cars';
import { addPreparationTask } from './preparation-task/add/api/addPreparationTask';
import { getPreparationTasks } from './preparation-task/api/tasks';
import type {
  PreparationTask,
  PreparationTaskStatus,
} from './preparation-task/domain';
import { setPreparationTaskStatus } from './preparation-task/status/api/setPreparationTaskStatus';

export interface DddDataSource {
  mode: 'http' | 'indexeddb';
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

const httpSource: DddDataSource = {
  mode: 'http',
  listCars: getCars,
  createCar,
  updateCar,
  deleteCar,
  listTasks: getPreparationTasks,
  addTask: addPreparationTask,
  setTaskStatus: setPreparationTaskStatus,
};

const indexedSource: DddDataSource = {
  mode: 'indexeddb',
  listCars: indexed.listCars,
  createCar: indexed.createCar,
  updateCar: indexed.updateCar,
  deleteCar: indexed.deleteCar,
  listTasks: indexed.listTasks,
  addTask: indexed.addTask,
  setTaskStatus: indexed.setTaskStatus,
};

export function useDddDataSource(): DddDataSource {
  return useDataSourceMode().mode === 'indexeddb' ? indexedSource : httpSource;
}
