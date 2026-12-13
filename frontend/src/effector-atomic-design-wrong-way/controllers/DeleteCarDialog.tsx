import { useDeleteCar } from '../model/car/useDeleteCar';
import { DeleteConfirmation } from '../organisms/DeleteConfirmation';

interface DeleteCarDialogProps {
  carId: string;
  carName: string;
  onClose: () => void;
  onDeleted: () => void;
}

export function DeleteCarDialog({
  carId,
  carName,
  onClose,
  onDeleted,
}: DeleteCarDialogProps) {
  const deletion = useDeleteCar({ onSuccess: onDeleted });
  return (
    <DeleteConfirmation
      carName={carName}
      busy={deletion.isPending}
      error={deletion.error}
      onClose={onClose}
      onConfirm={() => {
        deletion.deleteCar(carId);
      }}
    />
  );
}
