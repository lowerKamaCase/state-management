import { useState } from 'react';
import type { CreateCarInput } from '../common/car-domain';
import type { MvvmDataSource } from '../data-source';
import { useCreateCar } from '../slices/create-car';
import type { CarListItem } from '../slices/list-cars/model/types/car-list-item';

export function useCarCreatorViewModel(
  source: Pick<MvvmDataSource, 'createCar' | 'mode'>,
  onSaved: () => void,
) {
  const [selectedCar, setSelectedCar] = useState<CarListItem | null>(null);
  const creation = useCreateCar({
    onSuccess: onSaved,
    createCar: source.createCar,
    mode: source.mode,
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
