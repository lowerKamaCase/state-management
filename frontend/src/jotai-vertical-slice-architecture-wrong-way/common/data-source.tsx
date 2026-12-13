import { createContext, useContext, type ReactNode } from 'react';
import type { DataSourceMode } from '../../data-source-mode/DataSourceMode';
import type { CarsQueryParams } from '../slices/list-cars/model/types/cars-query-params';
import type { PaginatedCars } from '../slices/list-cars/model/types/paginated-cars';
import type { Car, CreateCarInput, UpdateCarInput } from './car-domain';
import type {
  PreparationTask,
  PreparationTaskStatus,
} from './preparation-task';

export interface VerticalSliceDataSource {
  mode: DataSourceMode;
  listCars: (params: CarsQueryParams) => Promise<PaginatedCars>;
  createCar: (input: CreateCarInput) => Promise<Car>;
  updateCar: (id: string, input: UpdateCarInput) => Promise<Car>;
  deleteCar: (id: string) => Promise<void>;
  listTasks: (carId: string) => Promise<PreparationTask[]>;
  addTask: (carId: string, title: string) => Promise<PreparationTask>;
  setTaskStatus: (
    carId: string,
    taskId: string,
    status: PreparationTaskStatus,
  ) => Promise<PreparationTask>;
}

const DataSourceContext = createContext<VerticalSliceDataSource | null>(null);

export function VerticalSliceDataSourceProvider({
  value,
  children,
}: {
  value: VerticalSliceDataSource;
  children: ReactNode;
}) {
  return (
    <DataSourceContext.Provider value={value}>
      {children}
    </DataSourceContext.Provider>
  );
}

export function useVerticalSliceDataSource(): VerticalSliceDataSource {
  const value = useContext(DataSourceContext);
  if (!value) {
    throw new Error('VerticalSliceDataSourceProvider is missing');
  }
  return value;
}
