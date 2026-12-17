import { createEffect, createStore } from 'effector';
import { useUnit } from 'effector-react';
import { useCallback, useEffect, useRef, useState } from 'react';

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Request failed';
}

export function useEffectorAction<Input, Result>(
  action: (input: Input) => Promise<Result>,
  { onSuccess }: { onSuccess?: () => void | Promise<unknown> } = {},
) {
  const actionRef = useRef(action);
  const onSuccessRef = useRef(onSuccess);
  const [model] = useState(() => {
    const runFx = createEffect(async (input: Input) => {
      const result = await actionRef.current(input);
      await onSuccessRef.current?.();
      return result;
    });
    const $error = createStore<string | null>(null)
      .on(runFx, () => {
        return null;
      })
      .on(runFx.failData, (_, error) => {
        return errorMessage(error);
      });
    return {
      runFx,
      $error: $error.map((error) => {
        return error;
      }),
    };
  });
  const [run, isPending, error] = useUnit([
    model.runFx,
    model.runFx.pending,
    model.$error,
  ]);

  useEffect(() => {
    actionRef.current = action;
    onSuccessRef.current = onSuccess;
  }, [action, onSuccess]);

  const mutate = useCallback(
    (input: Input) => {
      void run(input).catch(() => {
        // The caller reads the error from this hook.
      });
    },
    [run],
  );

  return { mutate, mutateAsync: run, isPending, error };
}
