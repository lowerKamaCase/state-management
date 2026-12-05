import { useState } from 'react';
import { DeleteCarDialog } from '../slices/delete-car';
import type { CarListItem } from '../slices/list-cars/model/types/car-list-item';
import { useCarsList } from '../slices/list-cars/model/useCarsList';
import { useCarsListParams } from '../slices/list-cars/model/useCarsListParams';
import { CarsCatalog } from '../slices/list-cars/ui/CarsCatalog';
import { CarCreator } from './CarCreator';
import { CarEditor } from './CarEditor';
import { PreparationDialog } from './PreparationDialog';

export function CarsPage() {
  const listParams = useCarsListParams();
  const [isCreating, setIsCreating] = useState(false);
  const [editingCar, setEditingCar] = useState<CarListItem | null>(null);
  const [tasksCar, setTasksCar] = useState<CarListItem | null>(null);
  const [carToDelete, setCarToDelete] = useState<CarListItem | null>(null);

  const list = useCarsList(listParams.queryParams);

  const handleCarDeleted = () => {
    setCarToDelete(null);
    if (list.cars.length === 1 && listParams.page > 1) {
      listParams.changePage(listParams.page - 1);
    } else {
      void list.refetch();
    }
  };

  return (
    <div>
      <div className="group-between">
        <h3 className="page-title">
          Cars · React Query + Vertical Slice Architecture
        </h3>
        <button
          type="button"
          className="btn"
          onClick={() => {
            setIsCreating(true);
          }}
        >
          Add car
        </button>
      </div>

      {list.error && (
        <div className="alert alert-mb" role="alert">
          {list.error}
        </div>
      )}
      <CarsCatalog
        cars={list.cars}
        loading={list.isLoading}
        filters={listParams.filters}
        onFiltersChange={listParams.changeFilters}
        onFiltersReset={listParams.resetFilters}
        sortBy={listParams.sortBy}
        order={listParams.order}
        onSortChange={listParams.changeSort}
        pagination={list.pagination}
        page={listParams.page}
        pageSize={listParams.pageSize}
        onPageChange={listParams.changePage}
        onPageSizeChange={listParams.changePageSize}
        onOpenTasks={setTasksCar}
        onEdit={(car) => {
          setEditingCar(car);
        }}
        onDelete={setCarToDelete}
      />

      {carToDelete && (
        <DeleteCarDialog
          carId={carToDelete.id}
          carName={`${carToDelete.brand} ${carToDelete.model}`}
          onClose={() => {
            setCarToDelete(null);
          }}
          onDeleted={handleCarDeleted}
        />
      )}

      {editingCar && (
        <CarEditor
          car={editingCar}
          onClose={() => {
            setEditingCar(null);
          }}
          onSaved={list.refetch}
        />
      )}
      {isCreating && (
        <CarCreator
          onClose={() => {
            setIsCreating(false);
          }}
          onSaved={list.refetch}
        />
      )}
      {tasksCar && (
        <PreparationDialog
          key={tasksCar.id}
          carId={tasksCar.id}
          carName={`${tasksCar.brand} ${tasksCar.model}`}
          onClose={() => {
            setTasksCar(null);
          }}
          onChanged={list.refetch}
        />
      )}
    </div>
  );
}
