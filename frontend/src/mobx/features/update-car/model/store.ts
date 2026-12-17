import { makeAutoObservable, runInAction } from 'mobx';
import { updateCar } from '../../../../shared/entities/car/api/carsApi';
import type { UpdateCarInput } from '../../../../shared/entities/car/model/types';
import type { UpdateCarContract } from '../../../../shared/features/update-car/model/contract';

class UpdateCarStore {
  private _isPending = false;
  private _error: string | null = null;

  get isPending() {
    return this._isPending;
  }

  get error() {
    return this._error;
  }

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
  }

  async updateCar(payload: { id: string; input: UpdateCarInput }) {
    this._isPending = true;
    this._error = null;
    try {
      await updateCar(payload);
    } catch (e) {
      runInAction(() => {
        this._error = (e as Error).message;
      });
      throw e;
    } finally {
      runInAction(() => {
        this._isPending = false;
      });
    }
  }
}

const updateCarStore = new UpdateCarStore();

export function useUpdateCar() {
  return {
    // oxlint-disable-next-line typescript/unbound-method -- autoBind: true (see constructor)
    updateCar: updateCarStore.updateCar,
    isPending: updateCarStore.isPending,
    error: updateCarStore.error,
  };
}

const _typecheck: UpdateCarContract = { useUpdateCar };
void _typecheck;
