import { useReatomAction } from '../../../../shared/lib/reatom/useReatomAction';
import { useVerticalSliceDataSource } from '../../../common/data-source';

export function useCreateCar({
  onSuccess,
}: {
  onSuccess: () => void | Promise<unknown>;
}) {
  const { createCar } = useVerticalSliceDataSource();
  const mutation = useReatomAction(createCar, { onSuccess });

  return { createCar: mutation.mutateAsync, isPending: mutation.isPending };
}
