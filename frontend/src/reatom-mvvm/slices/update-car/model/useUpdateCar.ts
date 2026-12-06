import { useReatomAction } from '../../../../shared/lib/reatom/useReatomAction';
import type { UpdateCarInput } from '../../../common/car-domain';
import { useMvvmSource } from '../../../source-context';

export function useUpdateCar({ onSuccess }: { onSuccess: () => void }) {
  const source = useMvvmSource();
  const mutation = useReatomAction(
    ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return source.updateCar(id, input);
    },
    { onSuccess },
  );

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
