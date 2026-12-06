import { useEffect, useRef } from 'react';
import { useEffectorState } from '../../../../../shared/lib/effector/useEffectorState';

export function useDebouncedFilter(
  initialValue: string,
  delay: number,
  onCommit: (value: string) => void,
) {
  const [value, setValue] = useEffectorState(initialValue);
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
