import { makeAutoObservable } from 'mobx';
import {
  DEFAULT_FILTERS,
  type CarsFilters,
} from '../../shared/entities/car/model/types';

export class FilterCarsStore {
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
