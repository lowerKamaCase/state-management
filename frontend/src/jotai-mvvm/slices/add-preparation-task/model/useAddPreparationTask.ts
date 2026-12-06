import { useJotaiAction } from '../../../../shared/lib/jotai/useJotaiAction';
import { useMvvmSource } from '../../../source-context';

export function useAddPreparationTask({
  onSuccess,
}: {
  onSuccess: () => void;
}) {
  const source = useMvvmSource();
  const mutation = useJotaiAction(
    ({ carId, title }: { carId: string; title: string }) => {
      return source.addTask(carId, title);
    },
    { onSuccess },
  );

  return {
    addTask: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
