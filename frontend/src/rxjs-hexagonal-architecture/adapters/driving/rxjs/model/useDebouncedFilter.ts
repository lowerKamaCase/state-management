import { useEffect, useRef } from 'react';
import { useRxjsState } from '../../../../../shared/lib/rxjs/useRxjsState';

export function useDebouncedFilter(
  initialValue: string,
  delay: number,
  onCommit: (value: string) => void,
) {
  const [value, setValue] = useRxjsState(initialValue);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current !== null) {
        window.clearTimeout(timer.current);
      }
    };
  }, []);

  const change = (nextValue: string) => {
    setValue(nextValue);
    if (timer.current !== null) {
      window.clearTimeout(timer.current);
    }
    timer.current = window.setTimeout(() => {
      onCommit(nextValue);
      timer.current = null;
    }, delay);
  };

  const reset = () => {
    if (timer.current !== null) {
      window.clearTimeout(timer.current);
      timer.current = null;
    }
    setValue('');
  };

  return { value, change, reset };
}
