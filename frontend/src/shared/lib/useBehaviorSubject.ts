import { useSyncExternalStore } from 'react';
import type { BehaviorSubject } from 'rxjs';

export type BehaviorSubjectReader<T> = Pick<
  BehaviorSubject<T>,
  'subscribe' | 'getValue'
>;

/** Preserve live reads/subscriptions without exposing next/error/complete. */
export function readonlyBehaviorSubject<T>(
  subject: BehaviorSubject<T>,
): BehaviorSubjectReader<T> {
  const observable = subject.asObservable();
  return {
    subscribe: observable.subscribe.bind(observable),
    getValue: () => {
      return subject.getValue();
    },
  };
}

/**
 * Plain RxJS has no official React binding — this is the standard bridge:
 * useSyncExternalStore subscribes to the subject and reads its always-current
 * value via getValue(). Shared by every rxjs/rxjs-dynamic-models model file
 * (static or dynamic — a fresh BehaviorSubject works with this hook exactly
 * the same way a module-level one does).
 */
export function useBehaviorSubject<T>(subject$: BehaviorSubjectReader<T>): T {
  return useSyncExternalStore(
    (onStoreChange) => {
      const subscription = subject$.subscribe(() => {
        onStoreChange();
      });
      return () => {
        subscription.unsubscribe();
      };
    },
    () => {
      return subject$.getValue();
    },
  );
}
