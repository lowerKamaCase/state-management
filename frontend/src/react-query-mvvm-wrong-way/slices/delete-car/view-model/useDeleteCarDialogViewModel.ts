import type { MvvmDataSource } from '../../../data-source';
import { useDeleteCar } from '../model/useDeleteCar';

export function useDeleteCarDialogViewModel(
  source: Pick<MvvmDataSource, 'deleteCar' | 'mode'>,
  carId: string,
  onDeleted: () => void,
) {
  const deletion = useDeleteCar({
    onSuccess: onDeleted,
    deleteCar: source.deleteCar,
    mode: source.mode,
  });
  return {
    isPending: deletion.isPending,
    error: deletion.error,
    confirmDelete: () => {
      deletion.deleteCar(carId);
    },
  };
}
