import { useJotaiAction } from '../../../../shared/lib/jotai/useJotaiAction';
import { useDddSource } from '../../../source-context';

export function useAddPreparationTask({
  onSuccess,
}: {
  onSuccess: () => void;
}) {
  const source = useDddSource();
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
