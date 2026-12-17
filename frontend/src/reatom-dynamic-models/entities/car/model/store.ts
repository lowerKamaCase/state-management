import { reatomAsync, withDataAtom, withErrorAtom } from '@reatom/async';
import { atom, type Ctx } from '@reatom/core';
import { useAtom, useCtx } from '@reatom/npm-react';
import { useEffect, useState } from 'react';
import { getCars } from '../../../../shared/entities/car/api/carsApi';
import type { CarsListContract } from '../../../../shared/entities/car/model/contract';
import type { CarsQueryParams } from '../../../../shared/entities/car/model/types';

/**
 * Unlike the static variant (a module-level singleton action, shared by
 * every mount), this factory is called fresh per component instance via
 * lazy useState — each mount gets its own action, so two CarsList consumers on
 * the same page never share state.
 */
function createCarsListModel() {
  const fetchCarsFx = reatomAsync((_ctx, params: CarsQueryParams) => {
    return getCars(params);
  }, 'fetchCarsFx').pipe(
    withDataAtom(),
    withErrorAtom((_ctx, e) => {
      return (e as Error).message;
    }),
  );
  let lastParams: CarsQueryParams | null = null;
  return {
    dataAtom: atom((ctx) => {
      return ctx.spy(fetchCarsFx.dataAtom);
    }),
    pendingAtom: atom((ctx) => {
      return ctx.spy(fetchCarsFx.pendingAtom);
    }),
    errorAtom: atom((ctx) => {
      return ctx.spy(fetchCarsFx.errorAtom);
    }),
    fetchCars: (ctx: Ctx, params: CarsQueryParams) => {
      lastParams = params;
      return fetchCarsFx(ctx, params);
    },
    refetch: (ctx: Ctx) => {
      if (lastParams) {
        return fetchCarsFx(ctx, lastParams);
      }
    },
  };
}

export function useCarsList(params: CarsQueryParams) {
  const ctx = useCtx();
  const [model] = useState(createCarsListModel);
  const [data] = useAtom(model.dataAtom);
  const [pending] = useAtom(model.pendingAtom);
  const [error] = useAtom(model.errorAtom);

  useEffect(() => {
    void model.fetchCars(ctx, params);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(params)]);

  return {
    cars: data?.data ?? [],
    meta: data?.meta,
    isLoading: pending > 0,
    isFetching: pending > 0,
    error: error ?? null,
    refetch: () => {
      void model.refetch(ctx);
    },
  };
}

const _typecheck: CarsListContract = { useCarsList };
void _typecheck;
