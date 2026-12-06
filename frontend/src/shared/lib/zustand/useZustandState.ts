import {
  useCallback,
  useState,
  type Dispatch,
  type SetStateAction,
} from 'react';
import { useStore } from 'zustand';
import { createStore } from 'zustand/vanilla';

export function useZustandState<T>(
  initial: T | (() => T),
): [T, Dispatch<SetStateAction<T>>] {
  const [store] = useState(() => {
    const value =
      typeof initial === 'function' ? (initial as () => T)() : initial;
    return createStore<{ value: T }>(() => {
      return { value };
    });
  });
  const value = useStore(store, (state) => {
    return state.value;
  });
  const setValue = useCallback<Dispatch<SetStateAction<T>>>(
    (update) => {
      store.setState((state) => {
        return {
          value:
            typeof update === 'function'
              ? (update as (previous: T) => T)(state.value)
              : update,
        };
      });
    },
    [store],
  );
  return [value, setValue];
}
