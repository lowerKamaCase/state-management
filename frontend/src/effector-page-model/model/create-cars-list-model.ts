import { createEffect, createStore } from 'effector';
import { getCars } from '../../shared/entities/car/api/carsApi';
import type { Car, PaginatedMeta } from '../../shared/entities/car/model/types';

export function createCarsListModel() {
  const fetchCarsFx = createEffect(getCars);

  const $cars = createStore<readonly Car[]>([]).on(
    fetchCarsFx.doneData,
    (_, res) => {
      return res.data;
    },
  );
  const $meta = createStore<PaginatedMeta | null>(null).on(
    fetchCarsFx.doneData,
    (_, res) => {
      return res.meta;
    },
  );
  const $isLoading = fetchCarsFx.pending;
  const $listError = createStore<string | null>(null)
    .on(fetchCarsFx.failData, (_, e) => {
      return e.message;
    })
    .on(fetchCarsFx.done, () => {
      return null;
    });

  return {
    $cars: $cars.map((value) => {
      return value;
    }),
    $meta: $meta.map((value) => {
      return value;
    }),
    $isLoading: $isLoading.map((value) => {
      return value;
    }),
    $listError: $listError.map((value) => {
      return value;
    }),
    fetchCarsFx,
  };
}
