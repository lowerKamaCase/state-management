import {
  addTask,
  createCar,
  deleteCar,
  listCars,
  listTasks,
  setTaskStatus,
  updateCar,
} from '../../../data-sources/indexed-db';
import type { CarRepository } from '../../application/ports/CarRepository';
import type { PreparationTaskRepository } from '../../application/ports/PreparationTaskRepository';

export const carRepository: CarRepository = {
  list: listCars,
  create: createCar,
  update: updateCar,
  remove: deleteCar,
};

export const preparationTaskRepository: PreparationTaskRepository = {
  list: listTasks,
  add: addTask,
  setStatus: setTaskStatus,
};
