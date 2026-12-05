import { useMutation } from '@tanstack/react-query';
import { useMvvmSource } from '../../../source-context';

export function useCreateCar({ onSuccess }: { onSuccess: () => void }) {
  const source = useMvvmSource();
  const mutation = useMutation({ mutationFn: source.createCar, onSuccess });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
