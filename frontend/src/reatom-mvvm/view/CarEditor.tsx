import type { Car } from '../common/car-domain';
import { useCarEditorViewModel } from '../view-model/useCarEditorViewModel';
import { CarFormModal } from './CarFormModal';

interface CarEditorProps {
  car: Car;
  onClose: () => void;
  onSaved: () => void;
}

export function CarEditor({ car, onClose, onSaved }: CarEditorProps) {
  const { form, isSubmitting } = useCarEditorViewModel({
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
