import { reaction, type IObservableValue } from 'mobx';
import { useCallback, useSyncExternalStore } from 'react';

export function useMobxSnapshot<T>(store: IObservableValue<T>): T {
  const subscribe = useCallback(
    (notify: () => void) => {
      return reaction(
        () => {
          return store.get();
        },
        () => {
          notify();
        },
      );
    },
    [store],
  );
  const getSnapshot = useCallback(() => {
    return store.get();
  }, [store]);

  return useSyncExternalStore(subscribe, getSnapshot);
}
