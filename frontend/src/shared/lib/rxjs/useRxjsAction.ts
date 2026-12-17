import { useCallback, useEffect, useRef, useState } from 'react';
import { BehaviorSubject } from 'rxjs';
import { useBehaviorSubject } from '../useBehaviorSubject';

interface ActionState {
  readonly isPending: boolean;
  readonly error: string | null;
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Request failed';
}

export function useRxjsAction<Input, Result>(
  action: (input: Input) => Promise<Result>,
  { onSuccess }: { onSuccess?: () => void | Promise<unknown> } = {},
) {
  const [subject] = useState(() => {
    return new BehaviorSubject<ActionState>({ isPending: false, error: null });
  });
  const state = useBehaviorSubject(subject);
  const actionRef = useRef(action);
  const onSuccessRef = useRef(onSuccess);

  useEffect(() => {
    actionRef.current = action;
    onSuccessRef.current = onSuccess;
  }, [action, onSuccess]);

  const mutateAsync = useCallback(
    async (input: Input): Promise<Result> => {
      subject.next({ isPending: true, error: null });
      try {
        const result = await actionRef.current(input);
        await onSuccessRef.current?.();
        return result;
      } catch (error) {
        subject.next({ ...subject.getValue(), error: errorMessage(error) });
        throw error;
      } finally {
        subject.next({ ...subject.getValue(), isPending: false });
      }
    },
    [subject],
  );

  const mutate = useCallback(
    (input: Input) => {
      void mutateAsync(input).catch(() => {
        // The caller reads the error from this hook.
      });
    },
    [mutateAsync],
  );

  return {
    mutate,
    mutateAsync,
    isPending: state.isPending,
    error: state.error,
  };
}
