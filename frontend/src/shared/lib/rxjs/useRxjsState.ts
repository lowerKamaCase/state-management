import {
  useCallback,
  useState,
  type Dispatch,
  type SetStateAction,
} from 'react';
import { BehaviorSubject } from 'rxjs';
import { useBehaviorSubject } from '../useBehaviorSubject';

/** React useState-compatible local state backed by a mounted RxJS subject. */
export function useRxjsState<T>(
  initial: T | (() => T),
): [T, Dispatch<SetStateAction<T>>] {
  const [subject] = useState(() => {
    return new BehaviorSubject<T>(
      typeof initial === 'function' ? (initial as () => T)() : initial,
    );
  });
  const value = useBehaviorSubject(subject);
  const setValue = useCallback<Dispatch<SetStateAction<T>>>(
    (next) => {
      subject.next(
        typeof next === 'function'
          ? (next as (previous: T) => T)(subject.getValue())
          : next,
      );
    },
    [subject],
  );

  return [value, setValue];
}
