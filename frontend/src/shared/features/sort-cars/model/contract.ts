import type {
  CarSortField,
  SortOrder,
} from '../../../entities/car/model/types';

export interface SortCarsResult {
  readonly sortBy: CarSortField;
  readonly order: SortOrder;
  readonly setSort: (sortBy: CarSortField, order: SortOrder) => void;
}

export interface SortCarsContract {
  useSortCars: () => SortCarsResult;
}
