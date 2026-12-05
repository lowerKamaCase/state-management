import { DeleteCarDialog } from '../slices/delete-car';
import { CarsCatalog } from '../slices/list-cars/ui/CarsCatalog';
import { MvvmSourceProvider } from '../source-context';
import { useCarsPageViewModel } from '../view-model/useCarsPageViewModel';
import { CarCreator } from './CarCreator';
import { CarEditor } from './CarEditor';
import { PreparationDialog } from './PreparationDialog';

export function CarsPage() {
  return (
    <MvvmSourceProvider>
      <CarsPageContent />
    </MvvmSourceProvider>
  );
}

function CarsPageContent() {
  const viewModel = useCarsPageViewModel();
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
          carId={carToDelete.id}
          carName={`${carToDelete.brand} ${carToDelete.model}`}
          onClose={viewModel.closeDelete}
          onDeleted={viewModel.handleCarDeleted}
        />
      )}

      {isCreating && (
        <CarCreator onClose={viewModel.closeCreate} onSaved={list.refetch} />
      )}
      {editingCar && (
        <CarEditor
          car={editingCar}
          onClose={viewModel.closeEdit}
          onSaved={list.refetch}
        />
      )}
      {tasksCar && (
        <PreparationDialog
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
