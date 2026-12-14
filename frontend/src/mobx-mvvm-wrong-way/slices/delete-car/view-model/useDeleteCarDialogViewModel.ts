import type { MvvmDataSource } from '../../../data-source';
import { useDeleteCar } from '../model/useDeleteCar';

export function useDeleteCarDialogViewModel(
  deleteCar: MvvmDataSource['deleteCar'],
  carId: string,
  onDeleted: () => void,
) {
  const deletion = useDeleteCar({
    onSuccess: onDeleted,
    deleteCar: deleteCar,
  });
  return {
    isPending: deletion.isPending,
    error: deletion.error,
    confirmDelete: () => {
      deletion.deleteCar(carId);
    },
  };
}
