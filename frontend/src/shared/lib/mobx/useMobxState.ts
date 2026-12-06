import { observable, runInAction } from 'mobx';
import {
  useCallback,
  useState,
  type Dispatch,
  type SetStateAction,
} from 'react';
import { useMobxSnapshot } from './useMobxSnapshot';

export function useMobxState<T>(
  initial: T | (() => T),
): [T, Dispatch<SetStateAction<T>>] {
  const [store] = useState(() => {
    const value =
      typeof initial === 'function' ? (initial as () => T)() : initial;
    return observable.box<T>(value, { deep: false });
  });
  const value = useMobxSnapshot(store);
  const setValue = useCallback<Dispatch<SetStateAction<T>>>(
    (update) => {
      runInAction(() => {
        store.set(
          typeof update === 'function'
            ? (update as (previous: T) => T)(store.get())
            : update,
        );
      });
    },
    [store],
  );
  return [value, setValue];
}
