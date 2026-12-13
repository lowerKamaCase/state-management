import { useMemo, useState } from 'react';
import type { DataSourceMode } from '../../../../../data-source-mode/DataSourceMode';
import type {
  ForBrowsingCars,
  ForEditingCars,
} from '../../../../hexagon/application/ports';
import type { CarListItem, CreateCarInput } from '../../../../hexagon/domain';
import { useCreateCar } from '../model/useCreateCar';
import { CarFormModal } from './CarFormModal';
import { CarSourcePicker } from './CarSourcePicker';

interface CarCreatorProps {
  source: DataSourceMode;
  listCars: ForBrowsingCars['listCars'];
  createCar: ForEditingCars['createCar'];
  createDraftFrom: ForEditingCars['createDraftFrom'];
  onClose: () => void;
  onSaved: () => void;
}

function toCreateInput(
  car: CarListItem | null,
  createDraftFrom: ForEditingCars['createDraftFrom'],
): CreateCarInput | undefined {
  if (!car) {
    return undefined;
  }
  return createDraftFrom(car);
}

export function CarCreator({
  source,
  listCars,
  createCar,
  createDraftFrom,
  onClose,
  onSaved,
}: CarCreatorProps) {
  const [selectedCar, setSelectedCar] = useState<CarListItem | null>(null);
  const creation = useCreateCar({ createCar, onSuccess: onSaved });
  const initialValues = useMemo(() => {
    return toCreateInput(selectedCar, createDraftFrom);
  }, [selectedCar, createDraftFrom]);

  return (
    <CarFormModal
      key={selectedCar?.id ?? 'blank'}
      title="Add car"
      submitLabel="Create"
      initialValues={initialValues}
      onClose={onClose}
      onSubmit={async (values) => {
        await creation.createCar(values);
      }}
      isSubmitting={creation.isPending}
    >
      <CarSourcePicker
        source={source}
        listCars={listCars}
        selectedCar={selectedCar}
        onSelect={setSelectedCar}
        disabled={creation.isPending}
      />
    </CarFormModal>
  );
}
