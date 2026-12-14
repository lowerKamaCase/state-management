import type { Car, CreateCarInput } from '../common/car-domain';
import type { MvvmDataSource } from '../data-source';
import { useUpdateCar } from '../slices/update-car';
import { useCarFormViewModel } from './useCarFormViewModel';

interface EditorOptions {
  car: Car;
  onClose: () => void;
}

export function useCarEditorViewModel(
  updateCar: MvvmDataSource['updateCar'],
  { car, onClose }: EditorOptions,
) {
  const update = useUpdateCar({ updateCar: updateCar });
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
