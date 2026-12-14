import { useZustandState } from '../../shared/lib/zustand/useZustandState';
import type { MvvmDataSource } from '../data-source';
import type { CarListItem } from '../slices/list-cars/model/types/car-list-item';
import type { CarSortField } from '../slices/list-cars/model/types/car-sort-field';
import { useCarsList } from '../slices/list-cars/model/useCarsList';
import { useCarsFiltersViewModel } from './useCarsFiltersViewModel';
import { useCarsListParams } from './useCarsListParams';

export function useCarsPageViewModel(
  source: Pick<MvvmDataSource, 'listCars' | 'mode'>,
) {
  const listParams = useCarsListParams();
  const list = useCarsList({
    params: listParams.queryParams,
    listCars: source.listCars,
    mode: source.mode,
  });
  const filtersViewModel = useCarsFiltersViewModel(
    listParams.filters,
    listParams.changeFilters,
    listParams.resetFilters,
  );
  const [isCreating, setIsCreating] = useZustandState(false);
  const [editingCar, setEditingCar] = useZustandState<CarListItem | null>(null);
  const [tasksCar, setTasksCar] = useZustandState<CarListItem | null>(null);
  const [carToDelete, setCarToDelete] = useZustandState<CarListItem | null>(
    null,
  );

  const handleCarDeleted = () => {
    setCarToDelete(null);
    if (list.cars.length === 1 && listParams.page > 1) {
      listParams.changePage(listParams.page - 1);
    } else {
      void list.refetch();
    }
  };

  return {
    listParams,
    list,
    filtersViewModel,
    isCreating,
    editingCar,
    tasksCar,
    carToDelete,
    openCreate: () => {
      setIsCreating(true);
    },
    openEdit: (car: CarListItem) => {
      setEditingCar(car);
    },
    closeCreate: () => {
      setIsCreating(false);
    },
    closeEdit: () => {
      setEditingCar(null);
    },
    openTasks: setTasksCar,
    closeTasks: () => {
      setTasksCar(null);
    },
    requestDelete: setCarToDelete,
    closeDelete: () => {
      setCarToDelete(null);
    },
    handleCarDeleted,
    toggleSort: (field: CarSortField) => {
      listParams.changeSort(
        field,
        field === listParams.sortBy && listParams.order === 'asc'
          ? 'desc'
          : 'asc',
      );
    },
  };
}
