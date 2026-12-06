import { useReatomAction } from '../../../../shared/lib/reatom/useReatomAction';
import { useDddSource } from '../../../source-context';

export function useCreateCar({
  onSuccess,
}: {
  onSuccess: () => void | Promise<unknown>;
}) {
  const source = useDddSource();
  const mutation = useReatomAction(source.createCar, { onSuccess });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
