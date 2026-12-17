import { reatomAsync, withErrorAtom } from '@reatom/async';
import { atom } from '@reatom/core';
import { useAtom, useCtx } from '@reatom/npm-react';
import { useState } from 'react';
import { deleteCar } from '../../../../shared/entities/car/api/carsApi';
import type { DeleteCarContract } from '../../../../shared/features/delete-car/model/contract';

function createDeleteCarModel() {
  const internal = reatomAsync((_ctx, id: string) => {
    return deleteCar(id);
  }, 'deleteCarFx').pipe(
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

export function useDeleteCar() {
  const ctx = useCtx();
  const [deleteCarFx] = useState(createDeleteCarModel);
  const [pending] = useAtom(deleteCarFx.pendingAtom);
  const [error] = useAtom(deleteCarFx.errorAtom);
  return {
    deleteCar: (id: string) => {
      return deleteCarFx.run(ctx, id);
    },
    isPending: pending > 0,
    error: error ?? null,
  };
}

const _typecheck: DeleteCarContract = { useDeleteCar };
void _typecheck;
