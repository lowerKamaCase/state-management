import { createEvent, createStore } from 'effector';
import { useUnit } from 'effector-react';
import { useEffect } from 'react';

interface ResourceState<T> {
  data: T | undefined;
  isFetching: boolean;
  error: string | null;
  version: number;
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Request failed';
}

// Used only by the intentionally coupled examples. The store and its loader
// outlive every component that displays the data.
export function createStaticEffectorResource<T>() {
  const started = createEvent<number>();
  const succeeded = createEvent<{ version: number; data: T }>();
  const failed = createEvent<{ version: number; error: string }>();
  const refreshRequested = createEvent();
  const $state = createStore<ResourceState<T>>({
    data: undefined,
    isFetching: true,
    error: null,
    version: 0,
  })
    .on(started, (state, version) => {
      return { ...state, version, isFetching: true, error: null };
    })
    .on(succeeded, (state, result) => {
      return result.version === state.version
        ? { ...state, data: result.data, isFetching: false }
        : state;
    })
    .on(failed, (state, result) => {
      return result.version === state.version
        ? { ...state, error: result.error, isFetching: false }
        : state;
    });

  let load: (() => Promise<T>) | null = null;
  let version = 0;

  async function refetch() {
    if (!load) {
      return;
    }
    const requestVersion = ++version;
    started(requestVersion);
    try {
      succeeded({ version: requestVersion, data: await load() });
    } catch (error) {
      failed({ version: requestVersion, error: errorMessage(error) });
    }
  }

  refreshRequested.watch(() => {
    void refetch();
  });

  function useResource({
    key,
    load: nextLoad,
  }: {
    key: readonly unknown[];
    load: () => Promise<T>;
  }) {
    const state = useUnit($state);
    const keySignature = JSON.stringify(key);

    useEffect(() => {
      load = nextLoad;
    }, [nextLoad]);

    useEffect(() => {
      void refetch();
    }, [keySignature]);

    return {
      data: state.data,
      isLoading: state.data === undefined && state.isFetching,
      isFetching: state.isFetching,
      error: state.error,
      refetch,
    };
  }

  return { $state, refreshRequested, refetch, useResource };
}
