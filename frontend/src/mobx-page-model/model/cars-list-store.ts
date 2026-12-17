import { makeAutoObservable, runInAction } from 'mobx';
import { getCars } from '../../shared/entities/car/api/carsApi';
import type {
  Car,
  CarsQueryParams,
  PaginatedMeta,
} from '../../shared/entities/car/model/types';

export class CarsListStore {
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
