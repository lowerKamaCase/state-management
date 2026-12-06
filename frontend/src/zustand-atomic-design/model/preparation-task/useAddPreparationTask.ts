import { useZustandAction } from '../../../shared/lib/zustand/useZustandAction';
import { useCarsDataSource } from '../../dataSource';

export function useAddPreparationTask({
  onSuccess,
}: {
  onSuccess: () => void;
}) {
  const { source } = useCarsDataSource();
  const mutation = useZustandAction(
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
