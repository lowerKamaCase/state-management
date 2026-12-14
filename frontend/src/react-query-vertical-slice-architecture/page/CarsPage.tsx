import { useState } from 'react';
import { useDataSourceMode } from '../../data-source-mode/DataSourceMode';
import {
  addTask as addIndexedDbTask,
  createCar as createIndexedDbCar,
  deleteCar as deleteIndexedDbCar,
  listCars as listIndexedDbCars,
  listTasks as listIndexedDbTasks,
  setTaskStatus as setIndexedDbTaskStatus,
  updateCar as updateIndexedDbCar,
} from '../../data-sources/indexed-db';
import type { VerticalSliceDataSource } from '../common/data-source';
import { addPreparationTask } from '../slices/add-preparation-task/api/addPreparationTask';
import { createCar } from '../slices/create-car/api/createCar';
import { DeleteCarDialog } from '../slices/delete-car';
import { deleteCar } from '../slices/delete-car/api/deleteCar';
import { getCars } from '../slices/list-cars/api/cars';
import type { CarListItem } from '../slices/list-cars/model/types/car-list-item';
import { useCarsList } from '../slices/list-cars/model/useCarsList';
import { useCarsListParams } from '../slices/list-cars/model/useCarsListParams';
import { CarsCatalog } from '../slices/list-cars/ui/CarsCatalog';
import { getPreparationTasks } from '../slices/list-preparation-tasks/api/tasks';
import { setPreparationTaskStatus } from '../slices/set-preparation-task-status/api/setPreparationTaskStatus';
import { updateCar } from '../slices/update-car/api/updateCar';
import { CarCreator } from './CarCreator';
import { CarEditor } from './CarEditor';
import { PreparationDialog } from './PreparationDialog';

export function CarsPage() {
  const { mode } = useDataSourceMode();
  const source: VerticalSliceDataSource =
    mode === 'indexeddb'
      ? {
          mode,
          listCars: listIndexedDbCars,
          createCar: createIndexedDbCar,
          updateCar: updateIndexedDbCar,
          deleteCar: deleteIndexedDbCar,
          listTasks: listIndexedDbTasks,
          addTask: addIndexedDbTask,
          setTaskStatus: setIndexedDbTaskStatus,
        }
      : {
          mode,
          listCars: getCars,
          createCar,
          updateCar,
          deleteCar,
          listTasks: getPreparationTasks,
          addTask: addPreparationTask,
          setTaskStatus: setPreparationTaskStatus,
        };
  return <CarsPageContent dataSource={source} />;
}

function CarsPageContent({
  dataSource,
}: {
  dataSource: VerticalSliceDataSource;
}) {
  const listParams = useCarsListParams();
  const [isCreating, setIsCreating] = useState(false);
  const [editingCar, setEditingCar] = useState<CarListItem | null>(null);
  const [tasksCar, setTasksCar] = useState<CarListItem | null>(null);
  const [carToDelete, setCarToDelete] = useState<CarListItem | null>(null);

  const list = useCarsList({
    params: listParams.queryParams,
    listCars: dataSource.listCars,
    mode: dataSource.mode,
  });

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
          deleteCar={dataSource.deleteCar}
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
          updateCar={dataSource.updateCar}
          car={editingCar}
          onClose={() => {
            setEditingCar(null);
          }}
          onSaved={list.refetch}
        />
      )}
      {isCreating && (
        <CarCreator
          createCar={dataSource.createCar}
          listCars={dataSource.listCars}
          mode={dataSource.mode}
          onClose={() => {
            setIsCreating(false);
          }}
          onSaved={list.refetch}
        />
      )}
      {tasksCar && (
        <PreparationDialog
          listTasks={dataSource.listTasks}
          addTask={dataSource.addTask}
          setTaskStatus={dataSource.setTaskStatus}
          mode={dataSource.mode}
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
