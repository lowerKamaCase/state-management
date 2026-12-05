import { useMutation } from '@tanstack/react-query';
import { useMvvmSource } from '../../../source-context';

export function useAddPreparationTask({
  onSuccess,
}: {
  onSuccess: () => void;
}) {
  const source = useMvvmSource();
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
