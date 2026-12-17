import type { CarsFilters } from '../../../entities/car/model/types';

export interface FilterCarsResult {
  readonly filters: CarsFilters;
  readonly setFilters: (patch: Partial<CarsFilters>) => void;
  readonly resetFilters: () => void;
}

export interface FilterCarsContract {
  useFilterCars: () => FilterCarsResult;
}
