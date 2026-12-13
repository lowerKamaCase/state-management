import { createContext, useContext, type ReactNode } from 'react';
import type { Car } from './types/car';
import type { CarsQueryParams } from './types/cars-query-params';
import type { CreateCarInput } from './types/create-car-input';
import type { PaginatedCars } from './types/paginated-cars';
import type { UpdateCarInput } from './types/update-car-input';

export interface CarDataSource {
  mode: 'http' | 'indexeddb';
  listCars: (params: CarsQueryParams) => Promise<PaginatedCars>;
  createCar: (input: CreateCarInput) => Promise<Car>;
  updateCar: (id: string, input: UpdateCarInput) => Promise<Car>;
  deleteCar: (id: string) => Promise<void>;
}

const Context = createContext<CarDataSource | null>(null);
export function CarDataSourceProvider({
  source,
  children,
}: {
  source: CarDataSource;
  children: ReactNode;
}) {
  return <Context.Provider value={source}>{children}</Context.Provider>;
}
export function useCarDataSource(): CarDataSource {
  const source = useContext(Context);
  if (!source) {
    throw new Error('CarDataSourceProvider is missing');
  }
  return source;
}
