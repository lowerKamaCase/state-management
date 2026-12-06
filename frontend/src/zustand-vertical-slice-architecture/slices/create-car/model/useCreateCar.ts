import { useZustandAction } from '../../../../shared/lib/zustand/useZustandAction';
import { useVerticalSliceDataSource } from '../../../common/data-source';

export function useCreateCar({
  onSuccess,
}: {
  onSuccess: () => void | Promise<unknown>;
}) {
  const { createCar } = useVerticalSliceDataSource();
  const mutation = useZustandAction(createCar, { onSuccess });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
