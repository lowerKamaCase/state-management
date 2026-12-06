import { atom, createStore, useAtom } from 'jotai';
import { useState, type Dispatch, type SetStateAction } from 'react';

export function useJotaiState<T>(
  initial: T | (() => T),
): [T, Dispatch<SetStateAction<T>>] {
  const [model] = useState(() => {
    const value =
      typeof initial === 'function' ? (initial as () => T)() : initial;
    return { store: createStore(), valueAtom: atom(value) };
  });
  const [value, setValue] = useAtom(model.valueAtom, { store: model.store });
  return [value, setValue];
}
