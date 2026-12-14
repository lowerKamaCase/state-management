import { useMvvmDataSource, type MvvmDataSource } from '../data-source';
import { DeleteCarDialog } from '../slices/delete-car';
import { CarsCatalog } from '../slices/list-cars/ui/CarsCatalog';
import { useCarsPageViewModel } from '../view-model/useCarsPageViewModel';
import { CarCreator } from './CarCreator';
import { CarEditor } from './CarEditor';
import { PreparationDialog } from './PreparationDialog';

export function CarsPage() {
  const dataSource = useMvvmDataSource();
  return <CarsPageContent dataSource={dataSource} />;
}

function CarsPageContent({ dataSource }: { dataSource: MvvmDataSource }) {
  const viewModel = useCarsPageViewModel({
    listCars: dataSource.listCars,
    mode: dataSource.mode,
  });
  const { listParams, list, isCreating, editingCar, tasksCar, carToDelete } =
    viewModel;

  return (
    <div>
      <div className="group-between">
        <h3 className="page-title">Cars · React Query + MVVM</h3>
        <button type="button" className="btn" onClick={viewModel.openCreate}>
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
        filtersControls={viewModel.filtersViewModel}
        sortBy={listParams.sortBy}
        order={listParams.order}
        onSortChange={viewModel.toggleSort}
        pagination={list.pagination}
        page={listParams.page}
        pageSize={listParams.pageSize}
        onPageChange={listParams.changePage}
        onPageSizeChange={listParams.changePageSize}
        onOpenTasks={viewModel.openTasks}
        onEdit={viewModel.openEdit}
        onDelete={viewModel.requestDelete}
      />

      {carToDelete && (
        <DeleteCarDialog
          deleteCar={dataSource.deleteCar}
          carId={carToDelete.id}
          carName={`${carToDelete.brand} ${carToDelete.model}`}
          onClose={viewModel.closeDelete}
          onDeleted={viewModel.handleCarDeleted}
        />
      )}

      {isCreating && (
        <CarCreator
          createCar={dataSource.createCar}
          listCars={dataSource.listCars}
          mode={dataSource.mode}
          onClose={viewModel.closeCreate}
          onSaved={list.refetch}
        />
      )}
      {editingCar && (
        <CarEditor
          updateCar={dataSource.updateCar}
          car={editingCar}
          onClose={viewModel.closeEdit}
          onSaved={list.refetch}
        />
      )}
      {tasksCar && (
        <PreparationDialog
          listTasks={dataSource.listTasks}
          mode={dataSource.mode}
          addTask={dataSource.addTask}
          setTaskStatus={dataSource.setTaskStatus}
          key={tasksCar.id}
          carId={tasksCar.id}
          carName={`${tasksCar.brand} ${tasksCar.model}`}
          onClose={viewModel.closeTasks}
          onChanged={list.refetch}
        />
      )}
    </div>
  );
}
