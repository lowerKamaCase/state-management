import { useJotaiAction } from '../../../../shared/lib/jotai/useJotaiAction';
import { useVerticalSliceDataSource } from '../../../common/data-source';

export function useCreateCar({
  onSuccess,
}: {
  onSuccess: () => void | Promise<unknown>;
}) {
  const { createCar } = useVerticalSliceDataSource();
  const mutation = useJotaiAction(createCar, { onSuccess });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
