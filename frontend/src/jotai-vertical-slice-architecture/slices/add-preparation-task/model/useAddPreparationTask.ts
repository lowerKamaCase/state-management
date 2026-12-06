import { useJotaiAction } from '../../../../shared/lib/jotai/useJotaiAction';
import { useVerticalSliceDataSource } from '../../../common/data-source';

export function useAddPreparationTask({
  onSuccess,
}: {
  onSuccess: () => void;
}) {
  const { addTask } = useVerticalSliceDataSource();
  const mutation = useJotaiAction(
    ({ carId, title }: { carId: string; title: string }) => {
      return addTask(carId, title);
    },
    { onSuccess },
  );

  return {
    addTask: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
  };
}
