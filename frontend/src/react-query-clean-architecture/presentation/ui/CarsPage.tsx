import { useState } from 'react';
import type { DataSourceMode } from '../../../data-source-mode/DataSourceMode';
import type { CarRepository } from '../../application/ports/CarRepository';
import type { PreparationTaskRepository } from '../../application/ports/PreparationTaskRepository';
import type { CarListItem } from '../../domain';
import { useCarsList } from '../model/useCarsList';
import { useCarsListParams } from '../model/useCarsListParams';
import { CarCreator } from './CarCreator';
import { CarEditor } from './CarEditor';
import { CarsCatalog } from './CarsCatalog';
import { DeleteCarDialog } from './DeleteCarDialog';
import { PreparationDialog } from './PreparationDialog';
import './catalog.css';
import './dialog.css';
import './delete-car-dialog.css';

interface CarsPageProps {
  source: DataSourceMode;
  carRepository: CarRepository;
  preparationTaskRepository: PreparationTaskRepository;
}

export function CarsPage({
  source,
  carRepository,
  preparationTaskRepository,
}: CarsPageProps) {
  const listParams = useCarsListParams();
  const [isCreating, setIsCreating] = useState(false);
  const [editingCar, setEditingCar] = useState<CarListItem | null>(null);
  const [tasksCar, setTasksCar] = useState<CarListItem | null>(null);
  const [carToDelete, setCarToDelete] = useState<CarListItem | null>(null);

  const list = useCarsList(carRepository.list, source, listParams.queryParams);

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
        <h3 className="page-title">Cars · React Query + Clean Architecture</h3>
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
          removeCar={carRepository.remove}
        />
      )}

      {isCreating && (
        <CarCreator
          source={source}
          listCars={carRepository.list}
          createCar={carRepository.create}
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
          updateCar={carRepository.update}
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
          repository={preparationTaskRepository}
          source={source}
        />
      )}
    </div>
  );
}
