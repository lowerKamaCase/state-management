import { useMutation } from '@tanstack/react-query';
import { useDddSource } from '../../../source-context';

export function useCreateCar({
  onSuccess,
}: {
  onSuccess: () => void | Promise<unknown>;
}) {
  const source = useDddSource();
  const mutation = useMutation({ mutationFn: source.createCar, onSuccess });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
