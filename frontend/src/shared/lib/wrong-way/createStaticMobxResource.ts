import { observable, runInAction } from 'mobx';
import { useEffect } from 'react';
import { useMobxSnapshot } from '../mobx/useMobxSnapshot';

interface ResourceState<T> {
  data: T | undefined;
  isFetching: boolean;
  error: string | null;
  version: number;
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Request failed';
}

// Deliberately singleton for the wrong-way examples: data and lifecycle are
// shared across every mounted consumer of the resource.
export function createStaticMobxResource<T>() {
  const store = observable.box<ResourceState<T>>(
    { data: undefined, isFetching: true, error: null, version: 0 },
    { deep: false },
  );
  const refreshRequested = observable.box(0);
  let load: (() => Promise<T>) | null = null;
  let version = 0;

  async function refetch() {
    if (!load) {
      return;
    }
    const requestVersion = ++version;
    runInAction(() => {
      store.set({
        ...store.get(),
        isFetching: true,
        error: null,
        version: requestVersion,
      });
    });
    try {
      const data = await load();
      if (requestVersion === version) {
        runInAction(() => {
          store.set({
            data,
            isFetching: false,
            error: null,
            version: requestVersion,
          });
        });
      }
    } catch (error) {
      if (requestVersion === version) {
        runInAction(() => {
          store.set({
            ...store.get(),
            isFetching: false,
            error: errorMessage(error),
          });
        });
      }
    }
  }

  function useResource({
    key,
    load: nextLoad,
  }: {
    key: readonly unknown[];
    load: () => Promise<T>;
  }) {
    const keySignature = JSON.stringify(key);
    const refreshVersion = useMobxSnapshot(refreshRequested);
    useEffect(() => {
      load = nextLoad;
    }, [nextLoad]);
    useEffect(() => {
      void refetch();
    }, [keySignature, refreshVersion]);
    const state = useMobxSnapshot(store);
    return {
      data: state.data,
      isLoading: state.data === undefined && state.isFetching,
      isFetching: state.isFetching,
      error: state.error,
      refetch,
    };
  }

  return { store, refreshRequested, refetch, useResource };
}
