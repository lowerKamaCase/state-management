import { useEffect } from 'react';
import { useStore } from 'zustand';
import { createStore, type StoreApi } from 'zustand/vanilla';

interface ResourceState<T> {
  data: T | undefined;
  isFetching: boolean;
  error: string | null;
  version: number;
  refreshRequested: number;
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Request failed';
}

// Deliberately singleton for the wrong-way examples: every consumer shares
// data, loading state, and the last loader registered by any consumer.
export function createStaticZustandResource<T>() {
  const store: StoreApi<ResourceState<T>> = createStore(() => {
    return {
      data: undefined,
      isFetching: true,
      error: null,
      version: 0,
      refreshRequested: 0,
    };
  });
  let load: (() => Promise<T>) | null = null;
  let version = 0;

  async function refetch() {
    if (!load) {
      return;
    }
    const requestVersion = ++version;
    store.setState({ isFetching: true, error: null, version: requestVersion });
    try {
      const data = await load();
      if (requestVersion === version) {
        store.setState({ data, isFetching: false, error: null });
      }
    } catch (error) {
      if (requestVersion === version) {
        store.setState({ isFetching: false, error: errorMessage(error) });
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
    const state = useStore(store);
    useEffect(() => {
      load = nextLoad;
    }, [nextLoad]);
    useEffect(() => {
      void refetch();
    }, [keySignature, state.refreshRequested]);
    return {
      data: state.data,
      isLoading: state.data === undefined && state.isFetching,
      isFetching: state.isFetching,
      error: state.error,
      refetch,
    };
  }

  return { store, refetch, useResource };
}
