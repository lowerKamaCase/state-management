import { createEffect, createEvent, createStore } from 'effector';
import { useUnit } from 'effector-react';
import { useCallback, useEffect, useRef, useState } from 'react';

interface ResourceState<T> {
  readonly data: T | undefined;
  readonly isFetching: boolean;
  readonly error: string | null;
  readonly version: number;
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Request failed';
}

function createResourceModel<T>(load: () => Promise<T>) {
  const requestStarted = createEvent<number>();
  const requestSucceeded = createEvent<{ version: number; data: T }>();
  const requestFailed = createEvent<{ version: number; error: string }>();
  const loadFx = createEffect(async () => {
    return load();
  });
  const $state = createStore<ResourceState<T>>({
    data: undefined,
    isFetching: true,
    error: null,
    version: 0,
  })
    .on(requestStarted, (state, version) => {
      return { ...state, version, isFetching: true, error: null };
    })
    .on(requestSucceeded, (state, result) => {
      return result.version === state.version
        ? { ...state, data: result.data, isFetching: false }
        : state;
    })
    .on(requestFailed, (state, result) => {
      return result.version === state.version
        ? { ...state, error: result.error, isFetching: false }
        : state;
    });

  return {
    $state: $state.map((value) => {
      return value;
    }),
    requestStarted,
    requestSucceeded,
    requestFailed,
    loadFx,
  };
}

export function useEffectorResource<T>({
  key,
  load,
}: {
  key: readonly unknown[];
  load: () => Promise<T>;
}) {
  const loadRef = useRef(load);
  const versionRef = useRef(0);
  const keySignature = JSON.stringify(key);
  const [model] = useState(() => {
    return createResourceModel<T>(() => {
      return loadRef.current();
    });
  });
  const [state, requestStarted, requestSucceeded, requestFailed, loadFx] =
    useUnit([
      model.$state,
      model.requestStarted,
      model.requestSucceeded,
      model.requestFailed,
      model.loadFx,
    ]);

  useEffect(() => {
    loadRef.current = load;
  }, [load]);

  const refetch = useCallback(async () => {
    const version = ++versionRef.current;
    requestStarted(version);
    try {
      const data = await loadFx();
      requestSucceeded({ version, data });
    } catch (error) {
      requestFailed({ version, error: errorMessage(error) });
    }
  }, [loadFx, requestFailed, requestStarted, requestSucceeded]);

  useEffect(() => {
    void refetch();
    return () => {
      versionRef.current += 1;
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
