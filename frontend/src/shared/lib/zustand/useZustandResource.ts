import { useCallback, useEffect, useRef, useState } from 'react';
import { useStore } from 'zustand';
import { createStore } from 'zustand/vanilla';

interface ResourceState<T> {
  readonly data: T | undefined;
  readonly isFetching: boolean;
  readonly error: string | null;
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Request failed';
}

export function useZustandResource<T>({
  key,
  load,
}: {
  key: readonly unknown[];
  load: () => Promise<T>;
}) {
  const [store] = useState(() => {
    return createStore<ResourceState<T>>(() => {
      return { data: undefined, isFetching: true, error: null };
    });
  });
  const loadRef = useRef(load);
  const requestVersion = useRef(0);
  const keySignature = JSON.stringify(key);

  useEffect(() => {
    loadRef.current = load;
  }, [load]);

  const refetch = useCallback(async () => {
    const version = ++requestVersion.current;
    store.setState({ isFetching: true, error: null });
    try {
      const data = await loadRef.current();
      if (version === requestVersion.current) {
        store.setState({ data, isFetching: false });
      }
    } catch (error) {
      if (version === requestVersion.current) {
        store.setState({ error: errorMessage(error), isFetching: false });
      }
    }
  }, [store]);

  useEffect(() => {
    void refetch();
    return () => {
      requestVersion.current += 1;
    };
  }, [keySignature, refetch]);

  const data = useStore(store, (state) => {
    return state.data;
  });
  const isFetching = useStore(store, (state) => {
    return state.isFetching;
  });
  const error = useStore(store, (state) => {
    return state.error;
  });

  return {
    data,
    isLoading: data === undefined && isFetching,
    isFetching,
    error,
    refetch,
  };
}
