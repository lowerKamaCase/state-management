import { atom, createStore, useAtom } from 'jotai';
import { useCallback, useEffect, useRef, useState } from 'react';

interface ResourceState<T> {
  readonly data: T | undefined;
  readonly isFetching: boolean;
  readonly error: string | null;
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Request failed';
}

export function useJotaiResource<T>({
  key,
  load,
}: {
  key: readonly unknown[];
  load: () => Promise<T>;
}) {
  const [model] = useState(() => {
    return {
      store: createStore(),
      stateAtom: atom<ResourceState<T>>({
        data: undefined,
        isFetching: true,
        error: null,
      }),
    };
  });
  const [state, setState] = useAtom(model.stateAtom, { store: model.store });
  const loadRef = useRef(load);
  const requestVersion = useRef(0);
  const keySignature = JSON.stringify(key);

  useEffect(() => {
    loadRef.current = load;
  }, [load]);

  const refetch = useCallback(async () => {
    const version = ++requestVersion.current;
    setState((current) => {
      return { ...current, isFetching: true, error: null };
    });
    try {
      const data = await loadRef.current();
      if (version === requestVersion.current) {
        setState({ data, isFetching: false, error: null });
      }
    } catch (error) {
      if (version === requestVersion.current) {
        setState((current) => {
          return { ...current, isFetching: false, error: errorMessage(error) };
        });
      }
    }
  }, [setState]);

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
