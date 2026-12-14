import type { CarsDataSourceSelection } from '../dataSource';
import { useDeleteCar } from '../model/car/useDeleteCar';
import { DeleteConfirmation } from '../organisms/DeleteConfirmation';

interface DeleteCarDialogProps {
  carId: string;
  carName: string;
  onClose: () => void;
  onDeleted: () => void;
  deleteCar: CarsDataSourceSelection['source']['deleteCar'];
  mode: CarsDataSourceSelection['mode'];
}

export function DeleteCarDialog({
  carId,
  carName,
  onClose,
  onDeleted,
  deleteCar,
  mode,
}: DeleteCarDialogProps) {
  const deletion = useDeleteCar({
    onSuccess: onDeleted,
    deleteCar: deleteCar,
    mode: mode,
  });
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
