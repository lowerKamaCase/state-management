import { observable, runInAction } from 'mobx';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useMobxSnapshot } from './useMobxSnapshot';

interface ActionState {
  readonly isPending: boolean;
  readonly error: string | null;
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Request failed';
}

export function useMobxAction<Input, Result>(
  action: (input: Input) => Promise<Result>,
  { onSuccess }: { onSuccess?: () => void | Promise<unknown> } = {},
) {
  const [store] = useState(() => {
    return observable.box<ActionState>(
      { isPending: false, error: null },
      { deep: false },
    );
  });
  const actionRef = useRef(action);
  const onSuccessRef = useRef(onSuccess);
  const state = useMobxSnapshot(store);

  useEffect(() => {
    actionRef.current = action;
    onSuccessRef.current = onSuccess;
  }, [action, onSuccess]);

  const mutateAsync = useCallback(
    async (input: Input): Promise<Result> => {
      runInAction(() => {
        store.set({ isPending: true, error: null });
      });
      try {
        const result = await actionRef.current(input);
        await onSuccessRef.current?.();
        return result;
      } catch (error) {
        runInAction(() => {
          store.set({ ...store.get(), error: errorMessage(error) });
        });
        throw error;
      } finally {
        runInAction(() => {
          store.set({ ...store.get(), isPending: false });
        });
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

  return {
    mutate,
    mutateAsync,
    isPending: state.isPending,
    error: state.error,
  };
}
