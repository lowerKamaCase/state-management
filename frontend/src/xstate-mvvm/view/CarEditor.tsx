import type { Car } from '../common/car-domain';
import type { MvvmDataSource } from '../data-source';
import { useCarEditorViewModel } from '../view-model/useCarEditorViewModel';
import { CarFormModal } from './CarFormModal';

interface CarEditorProps {
  car: Car;
  onClose: () => void;
  onSaved: () => void;
  updateCar: MvvmDataSource['updateCar'];
}

export function CarEditor({
  car,
  onClose,
  onSaved,
  updateCar,
}: CarEditorProps) {
  const { form, isSubmitting } = useCarEditorViewModel(updateCar, {
    car,
    onClose,
    onSaved,
  });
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
