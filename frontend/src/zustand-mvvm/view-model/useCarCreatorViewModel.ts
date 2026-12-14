import { useZustandState } from '../../shared/lib/zustand/useZustandState';
import type { CreateCarInput } from '../common/car-domain';
import type { MvvmDataSource } from '../data-source';
import { useCreateCar } from '../slices/create-car';
import type { CarListItem } from '../slices/list-cars/model/types/car-list-item';

export function useCarCreatorViewModel(
  createCarRequest: MvvmDataSource['createCar'],
  onSaved: () => void,
) {
  const [selectedCar, setSelectedCar] = useZustandState<CarListItem | null>(
    null,
  );
  const creation = useCreateCar({
    onSuccess: onSaved,
    createCar: createCarRequest,
  });
  const createCar = async (values: CreateCarInput) => {
    await creation.createCar(values);
  };

  return {
    selectedCar,
    selectCar: setSelectedCar,
    createCar,
    isSubmitting: creation.isPending,
  };
}
