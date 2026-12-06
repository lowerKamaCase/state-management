import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createCarsApplication } from '../src/react-query-hexogonal-architecture/hexagon/application/createCarsApplication.ts';
import type {
  CarCatalogReader,
  CarRepository,
  PreparationTaskRepository,
} from '../src/react-query-hexogonal-architecture/hexagon/application/ports.ts';
import type {
  Car,
  PreparationTask,
} from '../src/react-query-hexogonal-architecture/hexagon/domain/index.ts';

const original: Car = {
  id: 'car-1',
  brand: 'Toyota',
  model: 'Corolla',
  year: 2020,
  price: 18000,
  mileage: 40000,
  color: 'White',
  bodyType: 'SEDAN',
  createdAt: '2024-01-01T00:00:00.000Z',
  updatedAt: '2024-01-01T00:00:00.000Z',
};

function createFakeStorage() {
  const cars = new Map<string, Car>([[original.id, original]]);
  const tasks = new Map<string, PreparationTask>();

  const catalog: CarCatalogReader = {
    async list(params) {
      const data = [...cars.values()].map((car) => {
        const carTasks = [...tasks.values()].filter((task) => {
          return task.carId === car.id;
        });
        return {
          ...car,
          preparation: {
            done: carTasks.filter((task) => {
              return task.status === 'DONE';
            }).length,
            total: carTasks.length,
          },
        };
      });
      return {
        data,
        meta: {
          page: params.page,
          pageSize: params.pageSize,
          total: data.length,
          totalPages: Math.ceil(data.length / params.pageSize),
        },
      };
    },
  };

  const carRepository: CarRepository = {
    async create(input) {
      const car = { ...original, ...input, id: `car-${cars.size + 1}` };
      cars.set(car.id, car);
      return car;
    },
    async update(id, input) {
      const car = cars.get(id);
      if (!car) {
        throw new Error('Car not found');
      }
      const updated = { ...car, ...input };
      cars.set(id, updated);
      return updated;
    },
    async remove(id) {
      cars.delete(id);
    },
  };

  const taskRepository: PreparationTaskRepository = {
    async list(carId) {
      return [...tasks.values()].filter((task) => {
        return task.carId === carId;
      });
    },
    async add(carId, title) {
      const task: PreparationTask = {
        id: `task-${tasks.size + 1}`,
        carId,
        title,
        status: 'OPEN',
        createdAt: original.createdAt,
        updatedAt: original.updatedAt,
      };
      tasks.set(task.id, task);
      return task;
    },
    async setStatus(carId, taskId, status) {
      const task = tasks.get(taskId);
      if (!task || task.carId !== carId) {
        throw new Error('Task not found');
      }
      const updated = { ...task, status };
      tasks.set(taskId, updated);
      return updated;
    },
  };

  return { catalog, carRepository, taskRepository };
}

test('a car can be copied into a new draft and edited through the application', async () => {
  const fake = createFakeStorage();
  const app = createCarsApplication({
    catalog: fake.catalog,
    cars: fake.carRepository,
    tasks: fake.taskRepository,
  });

  const draft = app.editing.createDraftFrom(original);
  assert.equal('id' in draft, false);
  const created = await app.editing.createCar({ ...draft, model: 'Camry' });
  assert.equal(created.model, 'Camry');
  const edited = await app.editing.updateCar(created.id, { color: 'Blue' });
  assert.equal(edited.color, 'Blue');

  const result = await app.browsing.listCars({
    filters: {},
    sortBy: 'createdAt',
    order: 'desc',
    page: 1,
    pageSize: 20,
  });
  assert.equal(result.meta.total, 2);

  await app.editing.deleteCar(created.id);
  assert.equal(
    (
      await app.browsing.listCars({
        filters: {},
        sortBy: 'createdAt',
        order: 'desc',
        page: 1,
        pageSize: 20,
      })
    ).meta.total,
    1,
  );
});

test('preparation status is toggled by domain policy with a fake task repository', async () => {
  const fake = createFakeStorage();
  const app = createCarsApplication({
    catalog: fake.catalog,
    cars: fake.carRepository,
    tasks: fake.taskRepository,
  });

  const task = await app.preparing.addTask(original.id, 'Take photos');
  assert.equal(task.status, 'OPEN');
  const done = await app.preparing.toggleTaskStatus(task);
  assert.equal(done.status, 'DONE');
  const reopened = await app.preparing.toggleTaskStatus(done);
  assert.equal(reopened.status, 'OPEN');
  assert.deepEqual(await app.preparing.listTasks(original.id), [reopened]);
});
