import { useEffect, useSyncExternalStore } from 'react';
import { BehaviorSubject, Subject } from 'rxjs';

interface ResourceState<T> {
  data: T | undefined;
  isFetching: boolean;
  error: string | null;
  version: number;
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Request failed';
}

// Deliberately module-scoped: this subject outlives every component using it.
export function createStaticRxjsResource<T>() {
  const state = new BehaviorSubject<ResourceState<T>>({
    data: undefined,
    isFetching: true,
    error: null,
    version: 0,
  });
  const refreshRequested = new Subject<void>();
  let load: (() => Promise<T>) | null = null;
  let version = 0;

  async function refetch() {
    if (!load) {
      return;
    }
    const requestVersion = ++version;
    state.next({
      ...state.value,
      version: requestVersion,
      isFetching: true,
      error: null,
    });
    try {
      const data = await load();
      if (requestVersion === version) {
        state.next({ ...state.value, data, isFetching: false });
      }
    } catch (error) {
      if (requestVersion === version) {
        state.next({
          ...state.value,
          error: errorMessage(error),
          isFetching: false,
        });
      }
    }
  }

  refreshRequested.subscribe(() => {
    void refetch();
  });

  function useResource({
    key,
    load: nextLoad,
  }: {
    key: readonly unknown[];
    load: () => Promise<T>;
  }) {
    const snapshot = useSyncExternalStore(
      (notify) => {
        const subscription = state.subscribe(notify);
        return () => {
          subscription.unsubscribe();
        };
      },
      () => {
        return state.value;
      },
    );
    const keySignature = JSON.stringify(key);
    useEffect(() => {
      load = nextLoad;
    }, [nextLoad]);
    useEffect(() => {
      void refetch();
    }, [keySignature]);
    return {
      data: snapshot.data,
      isLoading: snapshot.data === undefined && snapshot.isFetching,
      isFetching: snapshot.isFetching,
      error: snapshot.error,
      refetch,
    };
  }

  return { state, refreshRequested, refetch, useResource };
}
