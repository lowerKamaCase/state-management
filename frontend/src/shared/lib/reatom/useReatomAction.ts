import { atom } from '@reatom/core';
import { useAtom, useCtx } from '@reatom/npm-react';
import { useCallback, useEffect, useRef, useState } from 'react';

interface ActionState {
  readonly isPending: boolean;
  readonly error: string | null;
}
function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Request failed';
}

export function useReatomAction<Input, Result>(
  action: (input: Input) => Promise<Result>,
  { onSuccess }: { onSuccess?: () => void | Promise<unknown> } = {},
) {
  const ctx = useCtx();
  const [model] = useState(() => {
    return {
      stateAtom: atom<ActionState>(
        { isPending: false, error: null },
        'scopedReatomAction',
      ),
    };
  });
  const [state] = useAtom(model.stateAtom);
  const actionRef = useRef(action);
  const onSuccessRef = useRef(onSuccess);
  useEffect(() => {
    actionRef.current = action;
    onSuccessRef.current = onSuccess;
  }, [action, onSuccess]);
  const mutateAsync = useCallback(
    async (input: Input): Promise<Result> => {
      model.stateAtom(ctx, { isPending: true, error: null });
      try {
        const result = await actionRef.current(input);
        await onSuccessRef.current?.();
        return result;
      } catch (error) {
        model.stateAtom(ctx, (current) => {
          return { ...current, error: errorMessage(error) };
        });
        throw error;
      } finally {
        model.stateAtom(ctx, (current) => {
          return { ...current, isPending: false };
        });
      }
    },
    [ctx, model],
  );
  const mutate = useCallback(
    (input: Input) => {
      void mutateAsync(input).catch(() => {
        /* state is exposed by this hook */
      });
    },
    [mutateAsync],
  );
  return {
    mutate,
    mutateAsync,
    isPending: state.isPending,
    error: state.error,
  };
}
