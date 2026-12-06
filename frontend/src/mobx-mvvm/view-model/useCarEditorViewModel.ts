import type { Car, CreateCarInput } from '../common/car-domain';
import { useUpdateCar } from '../slices/update-car';
import { useCarFormViewModel } from './useCarFormViewModel';

interface EditorOptions {
  car: Car;
  onClose: () => void;
  onSaved: () => void;
}

export function useCarEditorViewModel({
  car,
  onClose,
  onSaved,
}: EditorOptions) {
  const update = useUpdateCar({ onSuccess: onSaved });
  const save = async (values: CreateCarInput) => {
    await update.updateCar({ id: car.id, input: values });
  };
  const form = useCarFormViewModel({
    initialValues: car,
    onSubmit: save,
    onClose,
  });
  return { form, isSubmitting: update.isPending };
}
