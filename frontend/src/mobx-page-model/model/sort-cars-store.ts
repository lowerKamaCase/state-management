import { makeAutoObservable } from 'mobx';
import {
  DEFAULT_SORT,
  type CarSortField,
  type SortOrder,
} from '../../shared/entities/car/model/types';

export class SortCarsStore {
  private _sortBy: CarSortField = DEFAULT_SORT.sortBy;
  private _order: SortOrder = DEFAULT_SORT.order;

  get sortBy() {
    return this._sortBy;
  }

  get order() {
    return this._order;
  }

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
  }

  setSort(sortBy: CarSortField, order: SortOrder) {
    this._sortBy = sortBy;
    this._order = order;
  }
}
