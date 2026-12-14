import { useId, useState, type FormEvent } from 'react';
import type { VerticalSliceDataSource } from '../common/data-source';
import {
  MAX_PREPARATION_TASK_TITLE_LENGTH,
  parsePreparationTaskTitle,
  type PreparationTask,
} from '../common/preparation-task';
import { useAddPreparationTask } from '../slices/add-preparation-task';
import { usePreparationTasks } from '../slices/list-preparation-tasks/usePreparationTasks';
import { useSetPreparationTaskStatus } from '../slices/set-preparation-task-status';
import './dialog.css';

interface PreparationDialogProps {
  carId: string;
  carName: string;
  onClose: () => void;
  onChanged: () => void;
  listTasks: VerticalSliceDataSource['listTasks'];
  addTask: VerticalSliceDataSource['addTask'];
  setTaskStatus: VerticalSliceDataSource['setTaskStatus'];
  mode: VerticalSliceDataSource['mode'];
}

export function PreparationDialog({
  carId,
  carName,
  onClose,
  onChanged,
  listTasks,
  addTask,
  setTaskStatus,
  mode,
}: PreparationDialogProps) {
  const titleId = useId();
  const inputId = useId();
  const list = usePreparationTasks({
    carId: carId,
    listTasks: listTasks,
    mode: mode,
  });
  const [title, setTitle] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  const refresh = () => {
    void list.refetch();
    onChanged();
  };

  const add = useAddPreparationTask({
    onSuccess: () => {
      setTitle('');
      refresh();
    },
    addTask: addTask,
  });
  const status = useSetPreparationTaskStatus({
    onSuccess: refresh,
    setTaskStatus: setTaskStatus,
  });
  const isMutating = add.isPending || status.isPending;

  const handleAdd = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsedTitle = parsePreparationTaskTitle(title);
    if (parsedTitle === null) {
      setValidationError('Task title must contain 1–100 characters.');
      return;
    }
    setValidationError(null);
    add.addTask({ carId, title: parsedTitle });
  };

  const toggleStatus = (task: PreparationTask) => {
    status.setStatus({
      carId,
      taskId: task.id,
      status: task.status === 'DONE' ? 'OPEN' : 'DONE',
    });
  };

  return (
    <div
      className="modal-overlay"
      onClick={(event) => {
        if (event.target === event.currentTarget && !isMutating) {
          onClose();
        }
      }}
    >
      <div
        className="modal effector-vsa-preparation-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <div className="group-between">
          <h4 className="modal-title" id={titleId}>
            Preparation: {carName}
          </h4>
          <button
            type="button"
            className="btn-icon"
            onClick={onClose}
            disabled={isMutating}
            aria-label="Close preparation tasks"
          >
            ✕
          </button>
        </div>
        {list.error && <div className="alert alert-mb">{list.error}</div>}
        {validationError && (
          <div className="alert alert-mb" role="alert">
            {validationError}
          </div>
        )}
        {add.error && (
          <div className="alert alert-mb" role="alert">
            {add.error}
          </div>
        )}
        {status.error && (
          <div className="alert alert-mb" role="alert">
            {status.error}
          </div>
        )}
        {list.isLoading ? (
          <p>Loading tasks…</p>
        ) : (
          <ul className="effector-vsa-task-list">
            {list.tasks.map((task) => {
              return (
                <li key={task.id}>
                  <label
                    className={
                      task.status === 'DONE'
                        ? 'effector-vsa-task-done'
                        : undefined
                    }
                  >
                    <input
                      type="checkbox"
                      checked={task.status === 'DONE'}
                      disabled={status.isPending}
                      onChange={() => {
                        toggleStatus(task);
                      }}
                    />
                    <span>{task.title}</span>
                  </label>
                </li>
              );
            })}
            {list.tasks.length === 0 && (
              <li className="text-dim">No preparation tasks yet.</li>
            )}
          </ul>
        )}
        <form className="group effector-vsa-task-form" onSubmit={handleAdd}>
          <div className="field effector-vsa-task-field">
            <label htmlFor={inputId}>New task</label>
            <input
              id={inputId}
              value={title}
              maxLength={MAX_PREPARATION_TASK_TITLE_LENGTH}
              onChange={(event) => {
                setTitle(event.currentTarget.value);
              }}
              placeholder="Take photos"
            />
          </div>
          <button
            type="submit"
            className="btn"
            disabled={add.isPending || !title.trim()}
          >
            {add.isPending ? 'Adding…' : 'Add task'}
          </button>
        </form>
      </div>
    </div>
  );
}
