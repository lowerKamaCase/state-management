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
  browsing: ForBrowsingCars;
  editing: ForEditingCars;
  onClose: () => void;
  onSaved: () => void;
}

function toCreateInput(
  car: CarListItem | null,
  editing: ForEditingCars,
): CreateCarInput | undefined {
  if (!car) {
    return undefined;
  }
  return editing.createDraftFrom(car);
}

export function CarCreator({
  source,
  browsing,
  editing,
  onClose,
  onSaved,
}: CarCreatorProps) {
  const [selectedCar, setSelectedCar] = useState<CarListItem | null>(null);
  const creation = useCreateCar(editing, { onSuccess: onSaved });
  const initialValues = useMemo(() => {
    return toCreateInput(selectedCar, editing);
  }, [selectedCar, editing]);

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
        browsing={browsing}
        selectedCar={selectedCar}
        onSelect={setSelectedCar}
        disabled={creation.isPending}
      />
    </CarFormModal>
  );
}
