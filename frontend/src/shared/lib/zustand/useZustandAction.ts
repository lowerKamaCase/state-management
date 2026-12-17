import { useCallback, useEffect, useRef, useState } from 'react';
import { useStore } from 'zustand';
import { createStore } from 'zustand/vanilla';

interface ActionState {
  readonly isPending: boolean;
  readonly error: string | null;
}

export function useZustandAction<Input, Result>(
  action: (input: Input) => Promise<Result>,
  { onSuccess }: { onSuccess?: () => void | Promise<unknown> } = {},
) {
  const [store] = useState(() => {
    return createStore<ActionState>(() => {
      return { isPending: false, error: null };
    });
  });
  const actionRef = useRef(action);
  const onSuccessRef = useRef(onSuccess);

  useEffect(() => {
    actionRef.current = action;
    onSuccessRef.current = onSuccess;
  }, [action, onSuccess]);

  const mutateAsync = useCallback(
    async (input: Input): Promise<Result> => {
      store.setState({ isPending: true, error: null });
      try {
        const result = await actionRef.current(input);
        await onSuccessRef.current?.();
        return result;
      } catch (error) {
        store.setState({
          error: error instanceof Error ? error.message : 'Request failed',
        });
        throw error;
      } finally {
        store.setState({ isPending: false });
      }
    },
    [store],
  );

  const mutate = useCallback(
    (input: Input) => {
      void mutateAsync(input).catch(() => {
        // The caller reads the error from this hook.
      });
    },
    [mutateAsync],
  );

  const isPending = useStore(store, (state) => {
    return state.isPending;
  });
  const error = useStore(store, (state) => {
    return state.error;
  });

  return { mutate, mutateAsync, isPending, error };
}
