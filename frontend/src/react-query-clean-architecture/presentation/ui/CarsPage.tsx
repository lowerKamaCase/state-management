import { useState } from 'react';
import type { CarRepository } from '../../application/ports/CarRepository';
import type { PreparationTaskRepository } from '../../application/ports/PreparationTaskRepository';
import type { CarListItem } from '../../domain';
import { useCarsList } from '../model/useCarsList';
import { useCarsListParams } from '../model/useCarsListParams';
import { CarEditor } from './CarEditor';
import { CarsCatalog } from './CarsCatalog';
import { DeleteCarDialog } from './DeleteCarDialog';
import { PreparationDialog } from './PreparationDialog';
import './catalog.css';
import './dialog.css';
import './delete-car-dialog.css';

type EditorState = { mode: 'create' } | { mode: 'edit'; car: CarListItem };

interface CarsPageProps {
  carRepository: CarRepository;
  preparationTaskRepository: PreparationTaskRepository;
}

export function CarsPage({
  carRepository,
  preparationTaskRepository,
}: CarsPageProps) {
  const listParams = useCarsListParams();
  const [editor, setEditor] = useState<EditorState | null>(null);
  const [tasksCar, setTasksCar] = useState<CarListItem | null>(null);
  const [carToDelete, setCarToDelete] = useState<CarListItem | null>(null);

  const list = useCarsList(carRepository, listParams.queryParams);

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
          carId={carToDelete.id}
          carName={`${carToDelete.brand} ${carToDelete.model}`}
          onClose={() => {
            setCarToDelete(null);
          }}
          onDeleted={handleCarDeleted}
          repository={carRepository}
        />
      )}

      {editor && (
        <CarEditor
          mode={editor.mode}
          car={editor.mode === 'edit' ? editor.car : undefined}
          onClose={() => {
            setEditor(null);
          }}
          onSaved={list.refetch}
          repository={carRepository}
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
        />
      )}
    </div>
  );
}
