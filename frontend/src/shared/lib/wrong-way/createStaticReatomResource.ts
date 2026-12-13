import { atom } from '@reatom/core';
import { useAtom, useCtx } from '@reatom/npm-react';
import { useEffect } from 'react';

interface ResourceState<T> {
  data: T | undefined;
  isFetching: boolean;
  error: string | null;
  version: number;
}
const message = (e: unknown) => {
  return e instanceof Error ? e.message : 'Request failed';
};

export function createStaticReatomResource<T>() {
  const stateAtom = atom<ResourceState<T>>(
    { data: undefined, isFetching: true, error: null, version: 0 },
    'staticResource',
  );
  const refreshRequestedAtom = atom(0, 'staticRefreshRequested');
  let load: (() => Promise<T>) | null = null;
  let version = 0;
  let ctx: ReturnType<typeof import('@reatom/core').createCtx> | null = null;
  async function refetch() {
    if (!load || !ctx) {
      return;
    }
    const requestVersion = ++version;
    stateAtom(ctx, (s) => {
      return { ...s, version: requestVersion, isFetching: true, error: null };
    });
    try {
      const data = await load();
      stateAtom(ctx, (s) => {
        return s.version === requestVersion
          ? { ...s, data, isFetching: false }
          : s;
      });
    } catch (e) {
      stateAtom(ctx, (s) => {
        return s.version === requestVersion
          ? { ...s, error: message(e), isFetching: false }
          : s;
      });
    }
  }
  function useResource({
    key,
    load: nextLoad,
  }: {
    key: readonly unknown[];
    load: () => Promise<T>;
  }) {
    ctx = useCtx();
    const [state] = useAtom(stateAtom);
    const [refreshVersion] = useAtom(refreshRequestedAtom);
    const signature = JSON.stringify(key);
    useEffect(() => {
      load = nextLoad;
    }, [nextLoad]);
    useEffect(() => {
      void refetch();
    }, [signature, refreshVersion]);
    return {
      data: state.data,
      isLoading: state.data === undefined && state.isFetching,
      isFetching: state.isFetching,
      error: state.error,
      refetch,
    };
  }
  function getCtx() {
    if (!ctx) {
      throw new Error('Static Reatom resource was used before mounting');
    }
    return ctx;
  }
  return { stateAtom, refreshRequestedAtom, getCtx, refetch, useResource };
}
