import { useDeleteCar } from '../model/useDeleteCar';

export function useDeleteCarDialogViewModel(
  carId: string,
  onDeleted: () => void,
) {
  const deletion = useDeleteCar({ onSuccess: onDeleted });
  return {
    isPending: deletion.isPending,
    error: deletion.error,
    confirmDelete: () => {
      deletion.deleteCar(carId);
    },
  };
}
