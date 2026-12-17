import { useMachine } from '@xstate/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { assign, createMachine } from 'xstate';

interface ActionContext {
  readonly error: string | null;
}

type ActionEvent =
  { type: 'START' } | { type: 'SUCCESS' } | { type: 'FAIL'; error: string };

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Request failed';
}

export function useXstateAction<Input, Result>(
  action: (input: Input) => Promise<Result>,
  { onSuccess }: { onSuccess?: () => void | Promise<unknown> } = {},
) {
  const [machine] = useState(() => {
    return createMachine({
      types: {} as { context: ActionContext; events: ActionEvent },
      context: { error: null },
      initial: 'idle',
      states: {
        idle: { on: { START: 'pending' } },
        pending: {
          on: {
            START: 'pending',
            SUCCESS: { target: 'idle', actions: assign({ error: null }) },
            FAIL: {
              target: 'idle',
              actions: assign({
                error: ({ event }) => {
                  return event.error;
                },
              }),
            },
          },
        },
      },
    });
  });
  const [snapshot, send] = useMachine(machine);
  const actionRef = useRef(action);
  const onSuccessRef = useRef(onSuccess);

  useEffect(() => {
    actionRef.current = action;
    onSuccessRef.current = onSuccess;
  }, [action, onSuccess]);

  const mutateAsync = useCallback(
    async (input: Input): Promise<Result> => {
      send({ type: 'START' });
      try {
        const result = await actionRef.current(input);
        await onSuccessRef.current?.();
        send({ type: 'SUCCESS' });
        return result;
      } catch (error) {
        send({ type: 'FAIL', error: errorMessage(error) });
        throw error;
      }
    },
    [send],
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
    isPending: snapshot.matches('pending'),
    error: snapshot.context.error,
  };
}
