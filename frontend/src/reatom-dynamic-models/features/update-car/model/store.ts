import { reatomAsync, withErrorAtom } from '@reatom/async';
import { atom } from '@reatom/core';
import { useAtom, useCtx } from '@reatom/npm-react';
import { useState } from 'react';
import { updateCar } from '../../../../shared/entities/car/api/carsApi';
import type { UpdateCarInput } from '../../../../shared/entities/car/model/types';
import type { UpdateCarContract } from '../../../../shared/features/update-car/model/contract';

function createUpdateCarModel() {
  const internal = reatomAsync(
    (_ctx, payload: { id: string; input: UpdateCarInput }) => {
      return updateCar(payload);
    },
    'updateCarFx',
  ).pipe(
    withErrorAtom((_ctx, e) => {
      return (e as Error).message;
    }),
  );
  return {
    run: (...args: Parameters<typeof internal>) => {
      return internal(...args);
    },
    pendingAtom: atom((ctx) => {
      return ctx.spy(internal.pendingAtom);
    }),
    errorAtom: atom((ctx) => {
      return ctx.spy(internal.errorAtom);
    }),
  };
}

export function useUpdateCar() {
  const ctx = useCtx();
  const [updateCarFx] = useState(createUpdateCarModel);
  const [pending] = useAtom(updateCarFx.pendingAtom);
  const [error] = useAtom(updateCarFx.errorAtom);
  return {
    updateCar: (payload: { id: string; input: UpdateCarInput }) => {
      return updateCarFx.run(ctx, payload);
    },
    isPending: pending > 0,
    error: error ?? null,
  };
}

const _typecheck: UpdateCarContract = { useUpdateCar };
void _typecheck;
