import { useCallback, useEffect, useRef, useState } from 'react';
import { BehaviorSubject } from 'rxjs';
import { useBehaviorSubject } from '../useBehaviorSubject';

interface ResourceState<T> {
  readonly data: T | undefined;
  readonly isFetching: boolean;
  readonly error: string | null;
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Request failed';
}

export function useRxjsResource<T>({
  key,
  load,
}: {
  key: readonly unknown[];
  load: () => Promise<T>;
}) {
  const [subject] = useState(() => {
    return new BehaviorSubject<ResourceState<T>>({
      data: undefined,
      isFetching: true,
      error: null,
    });
  });
  const state = useBehaviorSubject(subject);
  const loadRef = useRef(load);
  const requestVersion = useRef(0);
  const keySignature = JSON.stringify(key);

  useEffect(() => {
    loadRef.current = load;
  }, [load]);

  const refetch = useCallback(async () => {
    const version = ++requestVersion.current;
    subject.next({ ...subject.getValue(), isFetching: true, error: null });
    try {
      const data = await loadRef.current();
      if (version === requestVersion.current) {
        subject.next({ data, isFetching: false, error: null });
      }
    } catch (error) {
      if (version === requestVersion.current) {
        subject.next({
          ...subject.getValue(),
          isFetching: false,
          error: errorMessage(error),
        });
      }
    }
  }, [subject]);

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
