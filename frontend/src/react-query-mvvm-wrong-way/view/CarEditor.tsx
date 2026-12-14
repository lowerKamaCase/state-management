import type { Car } from '../common/car-domain';
import type { MvvmDataSource } from '../data-source';
import { useCarEditorViewModel } from '../view-model/useCarEditorViewModel';
import { CarFormModal } from './CarFormModal';

interface CarEditorProps {
  car: Car;
  onClose: () => void;
  updateCar: MvvmDataSource['updateCar'];
  mode: MvvmDataSource['mode'];
}

export function CarEditor({ car, onClose, updateCar, mode }: CarEditorProps) {
  const { form, isSubmitting } = useCarEditorViewModel(
    { updateCar: updateCar, mode: mode },
    {
      car,
      onClose,
      onSaved: onClose,
    },
  );
  return (
    <CarFormModal
      title="Edit car"
      submitLabel="Save"
      onClose={onClose}
      onSubmit={form.submit}
      isSubmitting={isSubmitting}
      values={form.values}
      errors={form.errors}
      submitError={form.submitError}
      onFieldChange={form.setField}
    />
  );
}
