import { useJotaiState } from '../../shared/lib/jotai/useJotaiState';
import type { CreateCarInput } from '../common/car-domain';
import { useCreateCar } from '../slices/create-car';
import type { CarListItem } from '../slices/list-cars/model/types/car-list-item';

export function useCarCreatorViewModel() {
  const [selectedCar, setSelectedCar] = useJotaiState<CarListItem | null>(null);
  const creation = useCreateCar();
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
