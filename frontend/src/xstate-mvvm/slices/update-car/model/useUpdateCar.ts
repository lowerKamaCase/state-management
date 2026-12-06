import { useXstateAction } from '../../../../shared/lib/xstate/useXstateAction';
import type { UpdateCarInput } from '../../../common/car-domain';
import { useMvvmSource } from '../../../source-context';

export function useUpdateCar({ onSuccess }: { onSuccess: () => void }) {
  const source = useMvvmSource();
  const mutation = useXstateAction(
    ({ id, input }: { id: string; input: UpdateCarInput }) => {
      return source.updateCar(id, input);
    },
    { onSuccess },
  );

  return { updateCar: mutation.mutateAsync, isPending: mutation.isPending };
}
