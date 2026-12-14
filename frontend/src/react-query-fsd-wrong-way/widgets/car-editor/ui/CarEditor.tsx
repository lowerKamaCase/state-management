import { useMemo } from 'react';
import type { Car } from '../../../entities/car';
import type { CarDataSource } from '../../../entities/car/model/dataSource';
import { useUpdateCar } from '../../../features/update-car';
import { CarFormModal } from './CarFormModal';
import { toCreateInput } from './toCreateInput';

interface CarEditorProps {
  car: Car;
  onClose: () => void;
  updateCar: CarDataSource['updateCar'];
  mode: CarDataSource['mode'];
}

export function CarEditor({ car, onClose, updateCar, mode }: CarEditorProps) {
  const update = useUpdateCar({
    updateCar: updateCar,
    mode: mode,
  });
  const initialValues = useMemo(() => {
    return toCreateInput(car);
  }, [car]);

  return (
    <CarFormModal
      title="Edit car"
      submitLabel="Save"
      initialValues={initialValues}
      onClose={onClose}
      onSubmit={async (values) => {
        await update.updateCar({ id: car.id, input: values });
      }}
      isSubmitting={update.isPending}
    />
  );
}
