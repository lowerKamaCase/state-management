import { draftFromCar, nextPreparationStatus } from '../domain/index.ts';
import type {
  CarCatalogReader,
  CarRepository,
  ForBrowsingCars,
  ForEditingCars,
  ForPreparingCars,
  PreparationTaskRepository,
} from './ports.ts';

export interface CarsApplication {
  readonly browsing: ForBrowsingCars;
  readonly editing: ForEditingCars;
  readonly preparing: ForPreparingCars;
}

export function createCarsApplication(dependencies: {
  catalog: CarCatalogReader;
  cars: CarRepository;
  tasks: PreparationTaskRepository;
}): CarsApplication {
  const { catalog, cars, tasks } = dependencies;

  return {
    browsing: {
      listCars: (params) => {
        return catalog.list(params);
      },
    },
    editing: {
      createCar: (input) => {
        return cars.create(input);
      },
      updateCar: (id, input) => {
        return cars.update(id, input);
      },
      deleteCar: (id) => {
        return cars.remove(id);
      },
      createDraftFrom: draftFromCar,
    },
    preparing: {
      listTasks: (carId) => {
        return tasks.list(carId);
      },
      addTask: (carId, title) => {
        return tasks.add(carId, title);
      },
      toggleTaskStatus: (task) => {
        return tasks.setStatus(
          task.carId,
          task.id,
          nextPreparationStatus(task.status),
        );
      },
    },
  };
}
