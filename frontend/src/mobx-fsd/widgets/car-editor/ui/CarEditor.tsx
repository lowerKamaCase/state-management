import { useMemo } from 'react';
import type { Car } from '../../../entities/car';
import { useUpdateCar } from '../../../features/update-car';
import { CarFormModal } from './CarFormModal';
import { toCreateInput } from './toCreateInput';

interface CarEditorProps {
  car: Car;
  onClose: () => void;
  onSaved: () => void;
}

export function CarEditor({ car, onClose, onSaved }: CarEditorProps) {
  const update = useUpdateCar({ onSuccess: onSaved });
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
