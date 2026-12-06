import { atom } from '@reatom/core';
import { useAtom, useCtx } from '@reatom/npm-react';
import {
  useCallback,
  useState,
  type Dispatch,
  type SetStateAction,
} from 'react';

/** A component-scoped Reatom atom with React useState-compatible semantics. */
export function useReatomState<T>(
  initial: T | (() => T),
): [T, Dispatch<SetStateAction<T>>] {
  const ctx = useCtx();
  const [model] = useState(() => {
    return {
      stateAtom: atom(
        typeof initial === 'function' ? (initial as () => T)() : initial,
        'scopedReatomState',
      ),
    };
  });
  const [value] = useAtom(model.stateAtom);
  const setValue = useCallback<Dispatch<SetStateAction<T>>>(
    (next) => {
      model.stateAtom(ctx, next);
    },
    [ctx, model],
  );
  return [value, setValue];
}
