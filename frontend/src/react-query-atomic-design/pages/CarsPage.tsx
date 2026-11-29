import { useState } from 'react';
import { Button } from '../atoms/Button';
import { CarEditor } from '../controllers/CarEditor';
import { CarsCatalog } from '../controllers/CarsCatalog';
import { DeleteCarDialog } from '../controllers/DeleteCarDialog';
import { PreparationDialog } from '../controllers/PreparationDialog';
import type { CarListItem } from '../model/car/types/car-list-item';
import { useCarsList } from '../model/car/useCarsList';
import { useCarsListParams } from '../model/car/useCarsListParams';
import '../quarks/tokens.css';
import '../styles.css';

type EditorState = { mode: 'create' } | { mode: 'edit'; car: CarListItem };

export function CarsPage() {
  const listParams = useCarsListParams();
  const [editor, setEditor] = useState<EditorState | null>(null);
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
    <div className="atomic-design-page">
      <header className="group-between">
        <h3 className="page-title">Cars · React Query + Atomic Design</h3>
        <Button
          type="button"
          onClick={() => {
            setEditor({ mode: 'create' });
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
