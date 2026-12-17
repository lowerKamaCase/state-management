import { useDataSourceMode } from '../data-source-mode/DataSourceMode';
import * as indexed from '../data-sources/indexed-db';
import type { Car, CreateCarInput, UpdateCarInput } from './common/car-domain';
import type {
  PreparationTask,
  PreparationTaskStatus,
} from './common/preparation-task';
import { addPreparationTask } from './slices/add-preparation-task/api/addPreparationTask';
import { createCar } from './slices/create-car/api/createCar';
import { deleteCar } from './slices/delete-car/api/deleteCar';
import { getCars } from './slices/list-cars/api/cars';
import type { CarsQueryParams } from './slices/list-cars/model/types/cars-query-params';
import type { PaginatedCars } from './slices/list-cars/model/types/paginated-cars';
import { getPreparationTasks } from './slices/list-preparation-tasks/api/tasks';
import { setPreparationTaskStatus } from './slices/set-preparation-task-status/api/setPreparationTaskStatus';
import { updateCar } from './slices/update-car/api/updateCar';

export interface MvvmDataSource {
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
const httpSource: MvvmDataSource = {
  mode: 'http',
  listCars: getCars,
  createCar,
  updateCar,
  deleteCar,
  listTasks: getPreparationTasks,
  addTask: addPreparationTask,
  setTaskStatus: setPreparationTaskStatus,
};
const indexedSource: MvvmDataSource = {
  mode: 'indexeddb',
  listCars: indexed.listCars,
  createCar: indexed.createCar,
  updateCar: indexed.updateCar,
  deleteCar: indexed.deleteCar,
  listTasks: indexed.listTasks,
  addTask: indexed.addTask,
  setTaskStatus: indexed.setTaskStatus,
};
export function useMvvmDataSource(): MvvmDataSource {
  return useDataSourceMode().mode === 'indexeddb' ? indexedSource : httpSource;
}
