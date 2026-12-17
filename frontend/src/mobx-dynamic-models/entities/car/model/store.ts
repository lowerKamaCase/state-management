import { makeAutoObservable, runInAction } from 'mobx';
import { useEffect, useState } from 'react';
import { getCars } from '../../../../shared/entities/car/api/carsApi';
import type { CarsListContract } from '../../../../shared/entities/car/model/contract';
import type {
  Car,
  CarsQueryParams,
  PaginatedMeta,
} from '../../../../shared/entities/car/model/types';

/**
 * Unlike the static variant (one `new CarsListStore()` at module scope,
 * shared by every mount of this hook), the instance is created fresh per
 * component via `useState(() => new CarsListStore())` — each mount gets its
 * own store, so two CarsList consumers on the same page never share state.
 * The instance never leaves this file — only `useCarsList` is exported, so
 * no other module can reach in and call `fetchCars` directly. A mutation
 * feature that needs a fresh list calls the `refetch()` this hook returns.
 */
class CarsListStore {
  private _cars: readonly Car[] = [];
  private _meta: PaginatedMeta | null = null;
  private _isLoading = false;
  private _error: string | null = null;

  get cars() {
    return this._cars;
  }

  get meta() {
    return this._meta;
  }

  get isLoading() {
    return this._isLoading;
  }

  get error() {
    return this._error;
  }

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
  }

  async fetchCars(params: CarsQueryParams) {
    this._isLoading = true;
    this._error = null;
    try {
      const res = await getCars(params);
      runInAction(() => {
        this._cars = res.data;
        this._meta = res.meta;
        this._isLoading = false;
      });
    } catch (e) {
      runInAction(() => {
        this._error = (e as Error).message;
        this._isLoading = false;
      });
    }
  }
}

export function useCarsList(params: CarsQueryParams) {
  const [carsListStore] = useState(() => {
    return new CarsListStore();
  });
  useEffect(() => {
    void carsListStore.fetchCars(params);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(params)]);
  return {
    cars: carsListStore.cars,
    meta: carsListStore.meta ?? undefined,
    isLoading: carsListStore.isLoading,
    isFetching: carsListStore.isLoading,
    error: carsListStore.error,
    refetch: () => {
      void carsListStore.fetchCars(params);
    },
  };
}

const _typecheck: CarsListContract = { useCarsList };
void _typecheck;
