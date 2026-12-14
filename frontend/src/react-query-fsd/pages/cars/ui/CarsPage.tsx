import { useState } from 'react';
import { useDataSourceMode } from '../../../../data-source-mode/DataSourceMode';
import * as indexedDb from '../../../../data-sources/indexed-db';
import {
  useCarsList,
  useCarsListParams,
  type CarListItem,
} from '../../../entities/car';
import { getCars } from '../../../entities/car/api/cars';
import type { CarDataSource } from '../../../entities/car/model/dataSource';
import { getPreparationTasks } from '../../../entities/preparation-task/api/tasks';
import type { TaskDataSource } from '../../../entities/preparation-task/model/dataSource';
import { addPreparationTask } from '../../../features/add-preparation-task/api/addPreparationTask';
import { createCar } from '../../../features/create-car/api/createCar';
import { DeleteCarDialog } from '../../../features/delete-car';
import { deleteCar } from '../../../features/delete-car/api/deleteCar';
import { setPreparationTaskStatus } from '../../../features/set-preparation-task-status/api/setPreparationTaskStatus';
import { updateCar } from '../../../features/update-car/api/updateCar';
import { CarsCatalog } from '../../../widgets/car-catalog';
import { CarCreator, CarEditor } from '../../../widgets/car-editor';
import { PreparationDialog } from '../../../widgets/preparation-dialog';

type EditorState = { mode: 'create' } | { mode: 'edit'; car: CarListItem };

const httpCars: CarDataSource = {
  mode: 'http',
  listCars: getCars,
  createCar,
  updateCar,
  deleteCar,
};
const indexedCars: CarDataSource = {
  mode: 'indexeddb',
  listCars: (params) => {
    return indexedDb.listCars(params);
  },
  createCar: indexedDb.createCar,
  updateCar: indexedDb.updateCar,
  deleteCar: indexedDb.deleteCar,
};
const httpTasks: TaskDataSource = {
  mode: 'http',
  listTasks: getPreparationTasks,
  addTask: addPreparationTask,
  setTaskStatus: setPreparationTaskStatus,
};
const indexedTasks: TaskDataSource = {
  mode: 'indexeddb',
  listTasks: indexedDb.listTasks,
  addTask: indexedDb.addTask,
  setTaskStatus: indexedDb.setTaskStatus,
};

export function CarsPage() {
  const { mode } = useDataSourceMode();
  const carSource = mode === 'indexeddb' ? indexedCars : httpCars;
  const taskSource = mode === 'indexeddb' ? indexedTasks : httpTasks;
  return <CarsPageContent carSource={carSource} taskSource={taskSource} />;
}

function CarsPageContent({
  carSource,
  taskSource,
}: {
  carSource: CarDataSource;
  taskSource: TaskDataSource;
}) {
  const listParams = useCarsListParams();
  const [editor, setEditor] = useState<EditorState | null>(null);
  const [tasksCar, setTasksCar] = useState<CarListItem | null>(null);
  const [carToDelete, setCarToDelete] = useState<CarListItem | null>(null);

  const list = useCarsList({
    params: listParams.queryParams,
    listCars: carSource.listCars,
    mode: carSource.mode,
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
        <h3 className="page-title">Cars · React Query + FSD</h3>
        <button
          type="button"
          className="btn"
          onClick={() => {
            setEditor({ mode: 'create' });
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
          setEditor({ mode: 'edit', car });
        }}
        onDelete={setCarToDelete}
      />

      {carToDelete && (
        <DeleteCarDialog
          deleteCar={carSource.deleteCar}
          carId={carToDelete.id}
          carName={`${carToDelete.brand} ${carToDelete.model}`}
          onClose={() => {
            setCarToDelete(null);
          }}
          onDeleted={handleCarDeleted}
        />
      )}

      {editor?.mode === 'create' && (
        <CarCreator
          createCar={carSource.createCar}
          listCars={carSource.listCars}
          mode={carSource.mode}
          onClose={() => {
            setEditor(null);
          }}
          onSaved={list.refetch}
        />
      )}
      {editor?.mode === 'edit' && (
        <CarEditor
          updateCar={carSource.updateCar}
          car={editor.car}
          onClose={() => {
            setEditor(null);
          }}
          onSaved={list.refetch}
        />
      )}
      {tasksCar && (
        <PreparationDialog
          listTasks={taskSource.listTasks}
          addTask={taskSource.addTask}
          setTaskStatus={taskSource.setTaskStatus}
          mode={taskSource.mode}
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
