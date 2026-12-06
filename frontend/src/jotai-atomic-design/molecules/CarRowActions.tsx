import { Button } from '../atoms/Button';
import type { CarListItem } from '../model/car/types/car-list-item';

interface CarRowActionsProps {
  car: CarListItem;
  onOpenTasks: (car: CarListItem) => void;
  onEdit: (car: CarListItem) => void;
  onDelete: (car: CarListItem) => void;
}

export function CarRowActions({
  car,
  onOpenTasks,
  onEdit,
  onDelete,
}: CarRowActionsProps) {
  const name = `${car.brand} ${car.model}`;
  return (
    <>
      <td>
        <Button
          type="button"
          variant="default"
          className="ad-task-button"
          onClick={() => {
            onOpenTasks(car);
          }}
          aria-label={`Preparation tasks for ${name}`}
        >
          {car.preparation.done}/{car.preparation.total} tasks
        </Button>
      </td>
      <td>
        <div className="group">
          <Button
            type="button"
            variant="icon"
            onClick={() => {
              onEdit(car);
            }}
            aria-label={`Edit ${name}`}
          >
            вњЋ
          </Button>
          <Button
            type="button"
            variant="icon"
            className="btn-icon-danger"
            onClick={() => {
              onDelete(car);
            }}
            aria-label={`Delete ${name}`}
          >
            вњ•
          </Button>
        </div>
      </td>
    </>
  );
}
