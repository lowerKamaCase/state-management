import { makeAutoObservable } from 'mobx';
import {
  DEFAULT_FILTERS,
  type CarsFilters,
} from '../../../../shared/entities/car/model/types';
import type { FilterCarsContract } from '../../../../shared/features/filter-cars/model/contract';

class FilterCarsStore {
  private _filters: CarsFilters = DEFAULT_FILTERS;

  get filters() {
    return this._filters;
  }

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
  }

  setFilters(patch: Partial<CarsFilters>) {
    this._filters = { ...this._filters, ...patch };
  }

  resetFilters() {
    this._filters = DEFAULT_FILTERS;
  }
}

const filterCarsStore = new FilterCarsStore();

export function useFilterCars() {
  return {
    filters: filterCarsStore.filters,
    // oxlint-disable-next-line typescript/unbound-method -- autoBind: true (see constructor)
    setFilters: filterCarsStore.setFilters,
    // oxlint-disable-next-line typescript/unbound-method -- autoBind: true (see constructor)
    resetFilters: filterCarsStore.resetFilters,
  };
}

const _typecheck: FilterCarsContract = { useFilterCars };
void _typecheck;
