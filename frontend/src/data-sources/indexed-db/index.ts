import { openDB, type DBSchema, type IDBPDatabase } from 'idb';

export type BodyType =
  | 'SEDAN'
  | 'SUV'
  | 'HATCHBACK'
  | 'COUPE'
  | 'WAGON'
  | 'PICKUP'
  | 'VAN'
  | 'CONVERTIBLE';

export type TaskStatus = 'OPEN' | 'DONE';

export interface Car {
  id: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  color: string;
  bodyType: BodyType;
  createdAt: string;
  updatedAt: string;
}

export interface Task {
  id: string;
  carId: string;
  title: string;
  status: TaskStatus;
  createdAt: string;
  updatedAt: string;
}

export type CreateCarInput = Omit<Car, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdateCarInput = Partial<CreateCarInput>;
export type CarSortField = 'price' | 'year' | 'mileage' | 'createdAt' | 'brand';
export type SortOrder = 'asc' | 'desc';

export interface ListCarsParams {
  filters: {
    brand?: string;
    bodyType?: BodyType;
    color?: string;
    minYear?: number;
    maxYear?: number;
    minPrice?: number;
    maxPrice?: number;
    search?: string;
  };
  sortBy: CarSortField;
  order: SortOrder;
  page: number;
  pageSize: number;
}

export interface CarListItem extends Car {
  preparation: { done: number; total: number };
}

export interface ListCarsResult {
  data: CarListItem[];
  meta: { page: number; pageSize: number; total: number; totalPages: number };
}

interface CarsDatabase extends DBSchema {
  cars: { key: string; value: Car };
  tasks: { key: string; value: Task; indexes: { 'by-car-id': string } };
}

const DATABASE_NAME = 'cars-shared-indexed-db';
const DATABASE_VERSION = 1;

const seedCars: Car[] = [
  ['Toyota', 'Corolla', 2020, 18900, 42000, 'White', 'SEDAN'],
  ['Toyota', 'RAV4', 2022, 31500, 21000, 'Blue', 'SUV'],
  ['Honda', 'Civic', 2019, 20500, 51000, 'Red', 'SEDAN'],
  ['Honda', 'CR-V', 2021, 29900, 33000, 'Gray', 'SUV'],
  ['Ford', 'Mustang', 2023, 44900, 9000, 'Black', 'COUPE'],
  ['Ford', 'Explorer', 2018, 27400, 76000, 'Silver', 'SUV'],
  ['BMW', '3 Series', 2020, 38200, 38000, 'Black', 'SEDAN'],
  ['BMW', 'X5', 2022, 64800, 18000, 'White', 'SUV'],
  ['Audi', 'A4', 2017, 23900, 82000, 'Blue', 'SEDAN'],
  ['Audi', 'Q5', 2021, 41900, 27000, 'Gray', 'SUV'],
  ['Kia', 'Sportage', 2020, 24700, 46000, 'Silver', 'WAGON'],
  ['Hyundai', 'Tucson', 2023, 28600, 7000, 'White', 'SUV'],
  ['Mazda', 'Mazda3', 2018, 17600, 64000, 'Red', 'HATCHBACK'],
  ['Mazda', 'CX-5', 2019, 25300, 55000, 'Gray', 'SUV'],
  ['Volkswagen', 'Caddy', 2020, 22100, 49000, 'Silver', 'VAN'],
  ['Chevrolet', 'Camaro', 2016, 29900, 61000, 'Yellow', 'CONVERTIBLE'],
].map(([brand, model, year, price, mileage, color, bodyType], index) => {
  const timestamp = `2024-01-${String(index + 1).padStart(2, '0')}T00:00:00.000Z`;
  return {
    id: `seed-car-${String(index + 1).padStart(2, '0')}`,
    brand: brand as string,
    model: model as string,
    year: year as number,
    price: price as number,
    mileage: mileage as number,
    color: color as string,
    bodyType: bodyType as BodyType,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
});

const seedTasks: Task[] = seedCars.flatMap((car, index) => {
  const timestamp = car.createdAt;
  return index % 3 === 0
    ? [
        {
          id: `seed-task-${String(index + 1).padStart(2, '0')}`,
          carId: car.id,
          title: 'Inspect vehicle',
          status: index % 2 === 0 ? 'DONE' : 'OPEN',
          createdAt: timestamp,
          updatedAt: timestamp,
        },
      ]
    : [];
});

let databasePromise: Promise<IDBPDatabase<CarsDatabase>> | undefined;

function database(): Promise<IDBPDatabase<CarsDatabase>> {
  databasePromise ??= openDB<CarsDatabase>(DATABASE_NAME, DATABASE_VERSION, {
    upgrade(db) {
      const cars = db.createObjectStore('cars', { keyPath: 'id' });
      const tasks = db.createObjectStore('tasks', { keyPath: 'id' });
      tasks.createIndex('by-car-id', 'carId');
      for (const car of seedCars) {
        void cars.put(car);
      }
      for (const task of seedTasks) {
        void tasks.put(task);
      }
    },
  });
  return databasePromise;
}

function notFound(kind: string, id: string): Error {
  return new Error(`${kind} ${id} not found`);
}

function now(): string {
  return new Date().toISOString();
}

export async function listCars(
  params: ListCarsParams,
): Promise<ListCarsResult> {
  const db = await database();
  const cars = await db.getAll('cars');
  const { filters } = params;
  const equals = (value: string, expected?: string) => {
    return (
      expected === undefined || value.toLowerCase() === expected.toLowerCase()
    );
  };
  const contains = (value: string, expected?: string) => {
    return !expected || value.toLowerCase().includes(expected.toLowerCase());
  };
  const filtered = cars.filter((car) => {
    return (
      equals(car.brand, filters.brand) &&
      (filters.bodyType === undefined || car.bodyType === filters.bodyType) &&
      equals(car.color, filters.color) &&
      (filters.minYear === undefined || car.year >= filters.minYear) &&
      (filters.maxYear === undefined || car.year <= filters.maxYear) &&
      (filters.minPrice === undefined || car.price >= filters.minPrice) &&
      (filters.maxPrice === undefined || car.price <= filters.maxPrice) &&
      (contains(car.brand, filters.search) ||
        contains(car.model, filters.search))
    );
  });
  const direction = params.order === 'asc' ? 1 : -1;
  filtered.sort((a, b) => {
    const av = a[params.sortBy];
    const bv = b[params.sortBy];
    const comparison =
      typeof av === 'string' && typeof bv === 'string'
        ? av.toLowerCase().localeCompare(bv.toLowerCase())
        : (av as number) - (bv as number);
    return comparison === 0
      ? a.id.localeCompare(b.id) * direction
      : comparison * direction;
  });
  const total = filtered.length;
  const start = Math.max(0, (params.page - 1) * params.pageSize);
  const pageCars = filtered.slice(start, start + params.pageSize);
  const tasks = await db.getAll('tasks');
  const data = pageCars.map((car) => {
    const carTasks = tasks.filter((task) => {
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
      total,
      totalPages: Math.ceil(total / params.pageSize),
    },
  };
}

export async function createCar(input: CreateCarInput): Promise<Car> {
  const car: Car = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: now(),
    updatedAt: now(),
  };
  await (await database()).put('cars', car);
  return car;
}

export async function updateCar(
  id: string,
  input: UpdateCarInput,
): Promise<Car> {
  const db = await database();
  const tx = db.transaction('cars', 'readwrite');
  const existing = await tx.store.get(id);
  if (!existing) {
    throw notFound('Car', id);
  }
  const car = { ...existing, ...input, id, updatedAt: now() };
  await tx.store.put(car);
  await tx.done;
  return car;
}

export async function deleteCar(id: string): Promise<void> {
  const db = await database();
  const tx = db.transaction(['cars', 'tasks'], 'readwrite');
  if (!(await tx.objectStore('cars').get(id))) {
    throw notFound('Car', id);
  }
  const taskKeys = await tx
    .objectStore('tasks')
    .index('by-car-id')
    .getAllKeys(id);
  const deletions = taskKeys.map((taskKey) => {
    return tx.objectStore('tasks').delete(taskKey);
  });
  deletions.push(tx.objectStore('cars').delete(id));
  await Promise.all([...deletions, tx.done]);
}

export async function listTasks(carId: string): Promise<Task[]> {
  const db = await database();
  if (!(await db.get('cars', carId))) {
    throw notFound('Car', carId);
  }
  const tasks = await db.getAllFromIndex('tasks', 'by-car-id', carId);
  return tasks.sort((a, b) => {
    return a.createdAt.localeCompare(b.createdAt) || a.id.localeCompare(b.id);
  });
}

export async function addTask(carId: string, title: string): Promise<Task> {
  const db = await database();
  const tx = db.transaction(['cars', 'tasks'], 'readwrite');
  if (!(await tx.objectStore('cars').get(carId))) {
    throw notFound('Car', carId);
  }
  const task: Task = {
    id: crypto.randomUUID(),
    carId,
    title,
    status: 'OPEN',
    createdAt: now(),
    updatedAt: now(),
  };
  await tx.objectStore('tasks').put(task);
  await tx.done;
  return task;
}

export async function setTaskStatus(
  carId: string,
  taskId: string,
  status: TaskStatus,
): Promise<Task> {
  const db = await database();
  const tx = db.transaction(['cars', 'tasks'], 'readwrite');
  if (!(await tx.objectStore('cars').get(carId))) {
    throw notFound('Car', carId);
  }
  const task = await tx.objectStore('tasks').get(taskId);
  if (!task || task.carId !== carId) {
    throw notFound('Preparation task', taskId);
  }
  const updated = { ...task, status, updatedAt: now() };
  await tx.objectStore('tasks').put(updated);
  await tx.done;
  return updated;
}
