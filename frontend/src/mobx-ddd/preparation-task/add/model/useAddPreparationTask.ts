import { useMobxAction } from '../../../../shared/lib/mobx/useMobxAction';
import { useDddSource } from '../../../source-context';

export function useAddPreparationTask({
  onSuccess,
}: {
  onSuccess: () => void;
}) {
  const source = useDddSource();
  const mutation = useMobxAction(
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
