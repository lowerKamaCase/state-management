import { atom, createStore, useAtom } from 'jotai';
import { useCallback, useEffect, useRef, useState } from 'react';

interface ActionState {
  readonly isPending: boolean;
  readonly error: string | null;
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Request failed';
}

export function useJotaiAction<Input, Result>(
  action: (input: Input) => Promise<Result>,
  { onSuccess }: { onSuccess?: () => void | Promise<unknown> } = {},
) {
  const [model] = useState(() => {
    return {
      store: createStore(),
      stateAtom: atom<ActionState>({ isPending: false, error: null }),
    };
  });
  const [state, setState] = useAtom(model.stateAtom, { store: model.store });
  const actionRef = useRef(action);
  const onSuccessRef = useRef(onSuccess);

  useEffect(() => {
    actionRef.current = action;
    onSuccessRef.current = onSuccess;
  }, [action, onSuccess]);

  const mutateAsync = useCallback(
    async (input: Input): Promise<Result> => {
      setState({ isPending: true, error: null });
      try {
        const result = await actionRef.current(input);
        await onSuccessRef.current?.();
        return result;
      } catch (error) {
        setState((current) => {
          return { ...current, error: errorMessage(error) };
        });
        throw error;
      } finally {
        setState((current) => {
          return { ...current, isPending: false };
        });
      }
    },
    [setState],
  );
  const mutate = useCallback(
    (input: Input) => {
      void mutateAsync(input).catch(() => {
        // The caller reads the error from this hook.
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
