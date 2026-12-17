import { makeAutoObservable } from 'mobx';
import {
  DEFAULT_SORT,
  type CarSortField,
  type SortOrder,
} from '../../../../shared/entities/car/model/types';
import type { SortCarsContract } from '../../../../shared/features/sort-cars/model/contract';

class SortCarsStore {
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

const sortCarsStore = new SortCarsStore();

export function useSortCars() {
  return {
    sortBy: sortCarsStore.sortBy,
    order: sortCarsStore.order,
    // oxlint-disable-next-line typescript/unbound-method -- autoBind: true (see constructor)
    setSort: sortCarsStore.setSort,
  };
}

const _typecheck: SortCarsContract = { useSortCars };
void _typecheck;
