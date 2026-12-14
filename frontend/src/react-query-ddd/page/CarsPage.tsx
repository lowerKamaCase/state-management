import { useState } from 'react';
import { CarCreator } from '../car/create/ui/CarCreator';
import { DeleteCarDialog } from '../car/delete';
import { CarEditor } from '../car/ui';
import type { CarListItem } from '../catalog/model/types/car-list-item';
import { useCarsList } from '../catalog/model/useCarsList';
import { useCarsListParams } from '../catalog/model/useCarsListParams';
import { CarsCatalog } from '../catalog/ui/CarsCatalog';
import { useDddDataSource, type DddDataSource } from '../data-source';
import { PreparationDialog } from '../preparation-task/ui';

export function CarsPage() {
  const dataSource = useDddDataSource();
  return <CarsPageContent dataSource={dataSource} />;
}

function CarsPageContent({ dataSource }: { dataSource: DddDataSource }) {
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
        <h3 className="page-title">Cars · React Query + DDD</h3>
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
