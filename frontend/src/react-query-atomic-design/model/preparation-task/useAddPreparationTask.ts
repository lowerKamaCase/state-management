import { useMutation } from '@tanstack/react-query';
import { useCarsDataSource } from '../../dataSource';

export function useAddPreparationTask({
  onSuccess,
}: {
  onSuccess: () => void;
}) {
  const { source } = useCarsDataSource();
  const mutation = useMutation({
    mutationFn: ({ carId, title }: { carId: string; title: string }) => {
      return source.addTask(carId, title);
    },
    onSuccess,
  });

  return {
    addTask: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error?.message ?? null,
  };
}
