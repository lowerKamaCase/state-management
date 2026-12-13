import { useEffect, useRef } from 'react';
import { useZustandState } from '../../../../../shared/lib/zustand/useZustandState';

export function useDebouncedFilter(
  initialValue: string,
  delay: number,
  onCommit: (value: string) => void,
) {
  const [value, setValue] = useZustandState(initialValue);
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
