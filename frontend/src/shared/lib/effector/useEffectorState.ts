import { createEvent, createStore } from 'effector';
import { useUnit } from 'effector-react';
import { useState, type Dispatch, type SetStateAction } from 'react';

export function useEffectorState<T>(
  initial: T | (() => T),
): [T, Dispatch<SetStateAction<T>>] {
  const [model] = useState(() => {
    const changed = createEvent<SetStateAction<T>>();
    const value =
      typeof initial === 'function' ? (initial as () => T)() : initial;
    const $state = createStore(value).on(changed, (current, update) => {
      return typeof update === 'function'
        ? (update as (previous: T) => T)(current)
        : update;
    });
    return {
      $state: $state.map((state) => {
        return state;
      }),
      changed,
    };
  });
  const [value, setValue] = useUnit([model.$state, model.changed]);
  return [value, setValue];
}
