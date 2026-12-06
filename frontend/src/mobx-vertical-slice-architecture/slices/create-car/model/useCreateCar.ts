import { useMobxAction } from '../../../../shared/lib/mobx/useMobxAction';
import { useVerticalSliceDataSource } from '../../../common/data-source';

export function useCreateCar({
  onSuccess,
}: {
  onSuccess: () => void | Promise<unknown>;
}) {
  const { createCar } = useVerticalSliceDataSource();
  const mutation = useMobxAction(createCar, { onSuccess });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
