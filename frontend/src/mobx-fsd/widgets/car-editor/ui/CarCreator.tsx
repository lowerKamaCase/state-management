import { useMemo, useState } from 'react';
import type { CarListItem } from '../../../entities/car';
import { useCreateCar } from '../../../features/create-car';
import { CarFormModal } from './CarFormModal';
import { CarSourcePicker } from './CarSourcePicker';
import { toCreateInput } from './toCreateInput';

interface CarCreatorProps {
  onClose: () => void;
  onSaved: () => void;
}

export function CarCreator({ onClose, onSaved }: CarCreatorProps) {
  const create = useCreateCar({ onSuccess: onSaved });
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
        selectedCar={selectedCar}
        onSelect={setSelectedCar}
        disabled={create.isPending}
      />
    </CarFormModal>
  );
}
