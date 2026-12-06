import { useMachine } from '@xstate/react';
import {
  useCallback,
  useState,
  type Dispatch,
  type SetStateAction,
} from 'react';
import { assign, createMachine } from 'xstate';

type StateEvent<T> = {
  type: 'SET';
  value: SetStateAction<T>;
};

export function useXstateState<T>(
  initial: T | (() => T),
): [T, Dispatch<SetStateAction<T>>] {
  const [machine] = useState(() => {
    const initialValue =
      typeof initial === 'function' ? (initial as () => T)() : initial;

    return createMachine({
      types: {} as {
        context: { value: T };
        events: StateEvent<T>;
      },
      context: { value: initialValue },
      initial: 'active',
      states: {
        active: {
          on: {
            SET: {
              actions: assign({
                value: ({ context, event }) => {
                  return typeof event.value === 'function'
                    ? (event.value as (current: T) => T)(context.value)
                    : event.value;
                },
              }),
            },
          },
        },
      },
    });
  });
  const [snapshot, send] = useMachine(machine);
  const setValue = useCallback<Dispatch<SetStateAction<T>>>(
    (value) => {
      send({ type: 'SET', value });
    },
    [send],
  );

  return [snapshot.context.value, setValue];
}
