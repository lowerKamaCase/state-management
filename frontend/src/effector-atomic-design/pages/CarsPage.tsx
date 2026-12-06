import { useState } from 'react';
import { Button } from '../atoms/Button';
import { CarCreator } from '../controllers/CarCreator';
import { CarEditor } from '../controllers/CarEditor';
import { CarsCatalog } from '../controllers/CarsCatalog';
import { DeleteCarDialog } from '../controllers/DeleteCarDialog';
import { PreparationDialog } from '../controllers/PreparationDialog';
import type { CarListItem } from '../model/car/types/car-list-item';
import { useCarsList } from '../model/car/useCarsList';
import { useCarsListParams } from '../model/car/useCarsListParams';
import '../quarks/tokens.css';
import '../styles.css';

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
    <div className="effector-atomic-design-page">
      <header className="group-between">
        <h3 className="page-title">Cars · Effector + Atomic Design</h3>
        <Button
          type="button"
          onClick={() => {
            setIsCreating(true);
          }}
        >
          Add car
        </Button>
      </header>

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

      {isCreating && (
        <CarCreator
          onClose={() => {
            setIsCreating(false);
          }}
          onSaved={list.refetch}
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
