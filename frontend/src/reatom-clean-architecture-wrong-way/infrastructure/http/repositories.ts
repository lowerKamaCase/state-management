import type { CarRepository } from '../../application/ports/CarRepository';
import type { PreparationTaskRepository } from '../../application/ports/PreparationTaskRepository';
import {
  BODY_TYPES,
  type BodyType,
  type Car,
  type CarListItem,
  type CarsQueryParams,
  type CreateCarInput,
  type PaginatedCars,
  type PreparationTask,
  type PreparationTaskStatus,
  type UpdateCarInput,
} from '../../domain';
import { request } from './request';

function path(id: string) {
  return `/cars/${encodeURIComponent(id)}`;
}

function record(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object') {
    throw new Error('Invalid API response');
  }
  return value as Record<string, unknown>;
}

function isBodyType(value: unknown): value is BodyType {
  return (
    typeof value === 'string' &&
    BODY_TYPES.some((type) => {
      return type === value;
    })
  );
}

function parseCar(value: unknown): Car {
  const car = record(value);
  if (
    typeof car.id !== 'string' ||
    typeof car.brand !== 'string' ||
    typeof car.model !== 'string' ||
    typeof car.year !== 'number' ||
    typeof car.price !== 'number' ||
    typeof car.mileage !== 'number' ||
    typeof car.color !== 'string' ||
    !isBodyType(car.bodyType) ||
    typeof car.createdAt !== 'string' ||
    typeof car.updatedAt !== 'string'
  ) {
    throw new Error('Invalid car response');
  }
  return {
    id: car.id,
    brand: car.brand,
    model: car.model,
    year: car.year,
    price: car.price,
    mileage: car.mileage,
    color: car.color,
    bodyType: car.bodyType,
    createdAt: car.createdAt,
    updatedAt: car.updatedAt,
  };
}

function parseCarListItem(value: unknown): CarListItem {
  const car = parseCar(value);
  const preparation = record(record(value).preparation);
  if (
    typeof preparation.done !== 'number' ||
    typeof preparation.total !== 'number'
  ) {
    throw new Error('Invalid car preparation response');
  }
  return {
    ...car,
    preparation: { done: preparation.done, total: preparation.total },
  };
}

function parseTask(value: unknown): PreparationTask {
  const task = record(value);
  if (
    typeof task.id !== 'string' ||
    typeof task.carId !== 'string' ||
    typeof task.title !== 'string' ||
    (task.status !== 'OPEN' && task.status !== 'DONE') ||
    typeof task.createdAt !== 'string' ||
    typeof task.updatedAt !== 'string'
  ) {
    throw new Error('Invalid preparation task response');
  }
  return {
    id: task.id,
    carId: task.carId,
    title: task.title,
    status: task.status,
    createdAt: task.createdAt,
    updatedAt: task.updatedAt,
  };
}

function parseCars(value: unknown): PaginatedCars {
  const body = record(value);
  if (!Array.isArray(body.data)) {
    throw new Error('Invalid cars response');
  }
  const meta = record(body.meta);
  if (
    typeof meta.page !== 'number' ||
    typeof meta.pageSize !== 'number' ||
    typeof meta.total !== 'number' ||
    typeof meta.totalPages !== 'number'
  ) {
    throw new Error('Invalid cars pagination');
  }
  return {
    data: body.data.map(parseCarListItem),
    meta: {
      page: meta.page,
      pageSize: meta.pageSize,
      total: meta.total,
      totalPages: meta.totalPages,
    },
  };
}

export const carRepository: CarRepository = {
  async list(params: CarsQueryParams) {
    const query = new URLSearchParams();
    const { filters, ...options } = params;
    Object.entries({ ...filters, ...options }).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        query.set(key, String(value));
      }
    });
    return parseCars(await request(`/cars?${query}`));
  },
  async create(input: CreateCarInput) {
    return parseCar(
      await request('/cars', {
        method: 'POST',
        body: JSON.stringify(input),
      }),
    );
  },
  async update(id: string, input: UpdateCarInput) {
    return parseCar(
      await request(path(id), {
        method: 'PATCH',
        body: JSON.stringify(input),
      }),
    );
  },
  async remove(id: string) {
    await request(path(id), { method: 'DELETE' });
  },
};

export const preparationTaskRepository: PreparationTaskRepository = {
  async list(carId: string) {
    const value = await request(`${path(carId)}/preparation-tasks`);
    if (!Array.isArray(value)) {
      throw new Error('Invalid preparation tasks response');
    }
    return value.map(parseTask);
  },
  async add(carId: string, title: string) {
    return parseTask(
      await request(`${path(carId)}/preparation-tasks`, {
        method: 'POST',
        body: JSON.stringify({ title }),
      }),
    );
  },
  async setStatus(
    carId: string,
    taskId: string,
    status: PreparationTaskStatus,
  ) {
    return parseTask(
      await request(
        `${path(carId)}/preparation-tasks/${encodeURIComponent(taskId)}`,
        { method: 'PATCH', body: JSON.stringify({ status }) },
      ),
    );
  },
};
