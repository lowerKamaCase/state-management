import { useRxjsAction } from '../../../../shared/lib/rxjs/useRxjsAction';
import { useVerticalSliceDataSource } from '../../../common/data-source';

export function useCreateCar({
  onSuccess,
}: {
  onSuccess: () => void | Promise<unknown>;
}) {
  const { createCar } = useVerticalSliceDataSource();
  const mutation = useRxjsAction(createCar, { onSuccess });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
