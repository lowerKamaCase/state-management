import { useMemo, useState } from 'react';
import type { CarListItem } from '../../../entities/car';
import type { CarDataSource } from '../../../entities/car/model/dataSource';
import { useCreateCar } from '../../../features/create-car';
import { CarFormModal } from './CarFormModal';
import { CarSourcePicker } from './CarSourcePicker';
import { toCreateInput } from './toCreateInput';

interface CarCreatorProps {
  onClose: () => void;
  onSaved: () => void;
  createCar: CarDataSource['createCar'];
  listCars: CarDataSource['listCars'];
  mode: CarDataSource['mode'];
}

export function CarCreator({
  onClose,
  onSaved,
  createCar,
  listCars,
  mode,
}: CarCreatorProps) {
  const create = useCreateCar({
    onSuccess: onSaved,
    createCar: createCar,
  });
  const [selectedCar, setSelectedCar] = useState<CarListItem | null>(null);
  const initialValues = useMemo(() => {
    return toCreateInput(selectedCar);
  }, [selectedCar]);

  return (
    <CarFormModal
      key={selectedCar?.id ?? 'blank'}
      title="Add car"
      submitLabel="Create"
      initialValues={initialValues}
      onClose={onClose}
      onSubmit={async (values) => {
        await create.createCar(values);
      }}
      isSubmitting={create.isPending}
    >
      <CarSourcePicker
        listCars={listCars}
        mode={mode}
        selectedCar={selectedCar}
        onSelect={setSelectedCar}
        disabled={create.isPending}
      />
    </CarFormModal>
  );
}
