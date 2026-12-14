import type { Car, CreateCarInput } from '../common/car-domain';
import type { MvvmDataSource } from '../data-source';
import { useUpdateCar } from '../slices/update-car';
import { useCarFormViewModel } from './useCarFormViewModel';

interface EditorOptions {
  car: Car;
  onClose: () => void;
  onSaved: () => void;
}

export function useCarEditorViewModel(
  source: Pick<MvvmDataSource, 'updateCar' | 'mode'>,
  { car, onClose, onSaved }: EditorOptions,
) {
  const update = useUpdateCar({
    onSuccess: onSaved,
    updateCar: source.updateCar,
    mode: source.mode,
  });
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
