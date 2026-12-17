import { useMachine } from '@xstate/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { assign, createMachine } from 'xstate';

interface ResourceContext<T> {
  readonly data: T | undefined;
  readonly error: string | null;
}

type ResourceEvent<T> =
  | { type: 'START' }
  | { type: 'SUCCESS'; data: T }
  | { type: 'FAIL'; error: string };

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Request failed';
}

export function useXstateResource<T>({
  key,
  load,
}: {
  key: readonly unknown[];
  load: () => Promise<T>;
}) {
  const [machine] = useState(() => {
    return createMachine({
      types: {} as { context: ResourceContext<T>; events: ResourceEvent<T> },
      context: { data: undefined, error: null },
      initial: 'loading',
      states: {
        idle: { on: { START: 'loading' } },
        loading: {
          on: {
            START: 'loading',
            SUCCESS: {
              target: 'success',
              actions: assign({
                data: ({ event }) => {
                  return event.data;
                },
                error: null,
              }),
            },
            FAIL: {
              target: 'failure',
              actions: assign({
                error: ({ event }) => {
                  return event.error;
                },
              }),
            },
          },
        },
        success: { on: { START: 'loading' } },
        failure: { on: { START: 'loading' } },
      },
    });
  });
  const [snapshot, send] = useMachine(machine);
  const loadRef = useRef(load);
  const requestVersion = useRef(0);
  const keySignature = JSON.stringify(key);

  useEffect(() => {
    loadRef.current = load;
  }, [load]);

  const refetch = useCallback(async () => {
    const version = ++requestVersion.current;
    send({ type: 'START' });
    try {
      const data = await loadRef.current();
      if (version === requestVersion.current) {
        send({ type: 'SUCCESS', data });
      }
    } catch (error) {
      if (version === requestVersion.current) {
        send({ type: 'FAIL', error: errorMessage(error) });
      }
    }
  }, [send]);

  useEffect(() => {
    void refetch();
    return () => {
      requestVersion.current += 1;
    };
  }, [keySignature, refetch]);

  const isFetching = snapshot.matches('loading');
  return {
    data: snapshot.context.data,
    isLoading: snapshot.context.data === undefined && isFetching,
    isFetching,
    error: snapshot.context.error,
    refetch,
  };
}
