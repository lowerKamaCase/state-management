import { atom } from '@reatom/core';
import { useAtom, useCtx } from '@reatom/npm-react';
import { useCallback, useEffect, useRef, useState } from 'react';

interface ResourceState<T> {
  readonly data: T | undefined;
  readonly isFetching: boolean;
  readonly error: string | null;
}
function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Request failed';
}

export function useReatomResource<T>({
  key,
  load,
}: {
  key: readonly unknown[];
  load: () => Promise<T>;
}) {
  const ctx = useCtx();
  const [model] = useState(() => {
    return {
      stateAtom: atom<ResourceState<T>>(
        { data: undefined, isFetching: true, error: null },
        'scopedReatomResource',
      ),
    };
  });
  const [state] = useAtom(model.stateAtom);
  const loadRef = useRef(load);
  const requestVersion = useRef(0);
  const keySignature = JSON.stringify(key);
  useEffect(() => {
    loadRef.current = load;
  }, [load]);
  const refetch = useCallback(async () => {
    const version = ++requestVersion.current;
    model.stateAtom(ctx, (current) => {
      return { ...current, isFetching: true, error: null };
    });
    try {
      const data = await loadRef.current();
      if (version === requestVersion.current) {
        model.stateAtom(ctx, { data, isFetching: false, error: null });
      }
    } catch (error) {
      if (version === requestVersion.current) {
        model.stateAtom(ctx, (current) => {
          return { ...current, isFetching: false, error: errorMessage(error) };
        });
      }
    }
  }, [ctx, model]);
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
