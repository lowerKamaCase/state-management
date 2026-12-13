import { useSelector } from '@xstate/react';
import { useEffect } from 'react';
import { assign, createActor, createMachine, fromPromise } from 'xstate';

interface ResourceContext<T> {
  data: T | undefined;
  error: string | null;
  version: number;
  load: (() => Promise<T>) | null;
}
const message = (e: unknown) => {
  return e instanceof Error ? e.message : 'Request failed';
};

export function createStaticXstateResource<T>() {
  const machine = createMachine({
    types: {} as {
      context: ResourceContext<T>;
      events:
        | { type: 'FETCH'; load: () => Promise<T>; version: number }
        | { type: 'REFRESH' };
    },
    context: { data: undefined, error: null, version: 0, load: null },
    initial: 'idle',
    states: {
      idle: {
        on: {
          FETCH: {
            target: 'loading',
            actions: assign({
              load: ({ event }) => {
                return event.load;
              },
              version: ({ event }) => {
                return event.version;
              },
              error: () => {
                return null;
              },
            }),
          },
          REFRESH: 'loading',
        },
      },
      loading: {
        invoke: {
          src: fromPromise(
            async ({ input }: { input: { load: () => Promise<T> } }) => {
              return input.load();
            },
          ),
          input: ({ context }) => {
            return { load: context.load as () => Promise<T> };
          },
          onDone: {
            target: 'idle',
            actions: assign({
              data: ({ event }) => {
                return event.output;
              },
            }),
          },
          onError: {
            target: 'idle',
            actions: assign({
              error: ({ event }) => {
                return message(event.error);
              },
            }),
          },
        },
        on: {
          FETCH: {
            target: 'loading',
            reenter: true,
            actions: assign({
              load: ({ event }) => {
                return event.load;
              },
              version: ({ event }) => {
                return event.version;
              },
              error: () => {
                return null;
              },
            }),
          },
          REFRESH: { target: 'loading', reenter: true },
        },
      },
    },
  });
  const actor = createActor(machine).start();
  let version = 0;
  let load: (() => Promise<T>) | null = null;
  function refetch() {
    if (load) {
      actor.send({ type: 'FETCH', load, version: ++version });
    }
  }
  function useResource({
    key,
    load: nextLoad,
  }: {
    key: readonly unknown[];
    load: () => Promise<T>;
  }) {
    const snapshot = useSelector(actor, (s) => {
      return s;
    });
    const signature = JSON.stringify(key);
    useEffect(() => {
      load = nextLoad;
    }, [nextLoad]);
    useEffect(() => {
      refetch();
    }, [signature]);
    const isFetching = snapshot.matches('loading');
    return {
      data: snapshot.context.data,
      isLoading: snapshot.context.data === undefined && isFetching,
      isFetching,
      error: snapshot.context.error,
      refetch,
    };
  }
  return { actor, refetch, useResource };
}
