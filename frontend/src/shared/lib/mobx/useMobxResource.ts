import { observable, runInAction } from 'mobx';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useMobxSnapshot } from './useMobxSnapshot';

interface ResourceState<T> {
  readonly data: T | undefined;
  readonly isFetching: boolean;
  readonly error: string | null;
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Request failed';
}

export function useMobxResource<T>({
  key,
  load,
}: {
  key: readonly unknown[];
  load: () => Promise<T>;
}) {
  const [store] = useState(() => {
    return observable.box<ResourceState<T>>(
      { data: undefined, isFetching: true, error: null },
      { deep: false },
    );
  });
  const loadRef = useRef(load);
  const requestVersion = useRef(0);
  const keySignature = JSON.stringify(key);
  const state = useMobxSnapshot(store);

  useEffect(() => {
    loadRef.current = load;
  }, [load]);

  const refetch = useCallback(async () => {
    const version = ++requestVersion.current;
    runInAction(() => {
      store.set({ ...store.get(), isFetching: true, error: null });
    });
    try {
      const data = await loadRef.current();
      if (version === requestVersion.current) {
        runInAction(() => {
          store.set({ data, isFetching: false, error: null });
        });
      }
    } catch (error) {
      if (version === requestVersion.current) {
        runInAction(() => {
          store.set({
            ...store.get(),
            isFetching: false,
            error: errorMessage(error),
          });
        });
      }
    }
  }, [store]);

  useEffect(() => {
    void refetch();
    return () => {
      requestVersion.current += 1;
    };
  }, [keySignature, refetch]);

  return {
    data: state.data,
    isLoading: state.data === undefined && state.isFetching,
    isFetching: state.isFetching,
    error: state.error,
    refetch,
  };
}
