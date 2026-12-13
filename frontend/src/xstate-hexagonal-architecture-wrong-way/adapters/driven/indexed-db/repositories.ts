import {
  addTask,
  createCar,
  deleteCar,
  listCars,
  listTasks,
  setTaskStatus,
  updateCar,
} from '../../../../data-sources/indexed-db';
import type {
  CarCatalogReader,
  CarRepository,
  PreparationTaskRepository,
} from '../../../hexagon/application/ports';

export const indexedDbCatalog: CarCatalogReader = { list: listCars };

export const indexedDbCars: CarRepository = {
  create: createCar,
  update: updateCar,
  remove: deleteCar,
};

export const indexedDbTasks: PreparationTaskRepository = {
  list: listTasks,
  add: addTask,
  setStatus: setTaskStatus,
};
