import { useMemo, type ReactNode } from 'react';
import type { CreateCarInput } from '../common/car-domain';
import type { MvvmDataSource } from '../data-source';
import type { CarListItem } from '../slices/list-cars/model/types/car-list-item';
import { useCarCreatorViewModel } from '../view-model/useCarCreatorViewModel';
import { useCarFormViewModel } from '../view-model/useCarFormViewModel';
import { useCarSourcePickerViewModel } from '../view-model/useCarSourcePickerViewModel';
import { CarFormModal } from './CarFormModal';
import { CarSourcePicker } from './CarSourcePicker';

interface CarCreatorProps {
  onClose: () => void;
  createCar: MvvmDataSource['createCar'];
  mode: MvvmDataSource['mode'];
  listCars: MvvmDataSource['listCars'];
}

function toCreateInput(car: CarListItem | null): CreateCarInput | undefined {
  if (!car) {
    return undefined;
  }
  return {
    brand: car.brand,
    model: car.model,
    year: car.year,
    price: car.price,
    mileage: car.mileage,
    color: car.color,
    bodyType: car.bodyType,
  };
}

interface CarCreatorFormProps {
  initialValues?: CreateCarInput;
  picker: ReactNode;
  onClose: () => void;
  onSubmit: (values: CreateCarInput) => Promise<void>;
  isSubmitting: boolean;
}

function CarCreatorForm({
  initialValues,
  picker,
  onClose,
  onSubmit,
  isSubmitting,
}: CarCreatorFormProps) {
  const form = useCarFormViewModel({ initialValues, onSubmit, onClose });
  return (
    <CarFormModal
      title="Add car"
      submitLabel="Create"
      picker={picker}
      onClose={onClose}
      onSubmit={form.submit}
      isSubmitting={isSubmitting}
      values={form.values}
      errors={form.errors}
      submitError={form.submitError}
      onFieldChange={form.setField}
    />
  );
}

export function CarCreator({
  onClose,
  createCar,
  mode,
  listCars,
}: CarCreatorProps) {
  const creator = useCarCreatorViewModel(
    { createCar: createCar, mode: mode },
    onClose,
  );
  const picker = useCarSourcePickerViewModel({
    listCars: listCars,
    mode: mode,
  });
  const initialValues = useMemo(() => {
    return toCreateInput(creator.selectedCar);
  }, [creator.selectedCar]);

  return (
    <CarCreatorForm
      key={creator.selectedCar?.id ?? 'blank'}
      initialValues={initialValues}
      picker={
        <CarSourcePicker
          cars={picker.cars}
          loading={picker.loading}
          error={picker.error}
          search={picker.search}
          page={picker.page}
          totalPages={picker.totalPages}
          selectedCar={creator.selectedCar}
          disabled={creator.isSubmitting}
          onSearchChange={picker.changeSearch}
          onPageChange={picker.changePage}
          onSelect={creator.selectCar}
        />
      }
      onClose={onClose}
      onSubmit={creator.createCar}
      isSubmitting={creator.isSubmitting}
    />
  );
}
