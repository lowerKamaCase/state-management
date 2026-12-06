import { useZustandState } from '../../shared/lib/zustand/useZustandState';
import type { CreateCarInput } from '../common/car-domain';
import { useCreateCar } from '../slices/create-car';
import type { CarListItem } from '../slices/list-cars/model/types/car-list-item';

export function useCarCreatorViewModel(onSaved: () => void) {
  const [selectedCar, setSelectedCar] = useZustandState<CarListItem | null>(
    null,
  );
  const creation = useCreateCar({ onSuccess: onSaved });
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
