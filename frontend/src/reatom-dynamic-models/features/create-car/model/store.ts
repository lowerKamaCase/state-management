import { reatomAsync, withErrorAtom } from '@reatom/async';
import { atom } from '@reatom/core';
import { useAtom, useCtx } from '@reatom/npm-react';
import { useState } from 'react';
import { createCar } from '../../../../shared/entities/car/api/carsApi';
import type { CreateCarInput } from '../../../../shared/entities/car/model/types';
import type { CreateCarContract } from '../../../../shared/features/create-car/model/contract';

function createCreateCarModel() {
  const internal = reatomAsync((_ctx, input: CreateCarInput) => {
    return createCar(input);
  }, 'createCarFx').pipe(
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

export function useCreateCar() {
  const ctx = useCtx();
  const [createCarFx] = useState(createCreateCarModel);
  const [pending] = useAtom(createCarFx.pendingAtom);
  const [error] = useAtom(createCarFx.errorAtom);
  return {
    createCar: (input: CreateCarInput) => {
      return createCarFx.run(ctx, input);
    },
    isPending: pending > 0,
    error: error ?? null,
  };
}

const _typecheck: CreateCarContract = { useCreateCar };
void _typecheck;
