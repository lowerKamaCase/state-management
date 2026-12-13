import { atom, createStore, useAtomValue } from 'jotai';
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

// Deliberately module-scoped: this resource outlives every component using it.
export function createStaticJotaiResource<T>() {
  const stateAtom = atom<ResourceState<T>>({
    data: undefined,
    isFetching: true,
    error: null,
    version: 0,
  });
  const store = createStore();
  const refreshRequestedAtom = atom(0);
  let load: (() => Promise<T>) | null = null;
  let version = 0;

  async function refetch() {
    if (!load) {
      return;
    }
    const requestVersion = ++version;
    store.set(stateAtom, {
      ...store.get(stateAtom),
      version: requestVersion,
      isFetching: true,
      error: null,
    });
    try {
      const data = await load();
      if (requestVersion === version) {
        store.set(stateAtom, {
          ...store.get(stateAtom),
          data,
          isFetching: false,
        });
      }
    } catch (error) {
      if (requestVersion === version) {
        store.set(stateAtom, {
          ...store.get(stateAtom),
          error: errorMessage(error),
          isFetching: false,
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
    const state = useAtomValue(stateAtom, { store });
    const refreshVersion = useAtomValue(refreshRequestedAtom, { store });
    const keySignature = JSON.stringify(key);
    useEffect(() => {
      load = nextLoad;
    }, [nextLoad]);
    useEffect(() => {
      void refetch();
    }, [keySignature, refreshVersion]);
    return {
      data: state.data,
      isLoading: state.data === undefined && state.isFetching,
      isFetching: state.isFetching,
      error: state.error,
      refetch,
    };
  }

  return { stateAtom, store, refreshRequestedAtom, refetch, useResource };
}
