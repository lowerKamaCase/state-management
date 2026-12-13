import { useId, useState, type FormEvent } from 'react';
import type { DataSourceMode } from '../../../data-source-mode/DataSourceMode';
import type { PreparationTaskRepository } from '../../application/ports/PreparationTaskRepository';
import type { PreparationTask } from '../../domain';
import {
  useAddPreparationTask,
  usePreparationTasks,
  useSetPreparationTaskStatus,
} from '../model/usePreparationTasks';

interface PreparationDialogProps {
  carId: string;
  carName: string;
  onClose: () => void;
  onChanged: () => void;
  repository: PreparationTaskRepository;
  source: DataSourceMode;
}

export function PreparationDialog({
  carId,
  carName,
  onClose,
  onChanged,
  repository,
  source,
}: PreparationDialogProps) {
  const titleId = useId();
  const inputId = useId();
  const list = usePreparationTasks(repository.list, source, carId);
  const [title, setTitle] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  const refresh = () => {
    void list.refetch();
    onChanged();
  };

  const addition = useAddPreparationTask(repository.add, carId, {
    onSuccess: () => {
      setTitle('');
      refresh();
    },
  });
  const statusChange = useSetPreparationTaskStatus(
    repository.setStatus,
    carId,
    {
      onSuccess: refresh,
    },
  );
  const isMutating = addition.isPending || statusChange.isPending;

  const handleAdd = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = title.trim();
    if (!trimmed || trimmed.length > 100) {
      setValidationError('Task title must contain 1–100 characters.');
      return;
    }
    setValidationError(null);
    addition.addTask(trimmed);
  };

  const toggleStatus = (task: PreparationTask) => {
    statusChange.setStatus({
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
        className="modal zreatomclean-preparation-dialog"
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
        {addition.error && (
          <div className="alert alert-mb" role="alert">
            {addition.error}
          </div>
        )}
        {statusChange.error && (
          <div className="alert alert-mb" role="alert">
            {statusChange.error}
          </div>
        )}
        {list.isLoading ? (
          <p>Loading tasks…</p>
        ) : (
          <ul className="zreatomclean-task-list">
            {list.tasks.map((task) => {
              return (
                <li key={task.id}>
                  <label
                    className={
                      task.status === 'DONE'
                        ? 'zreatomclean-task-done'
                        : undefined
                    }
                  >
                    <input
                      type="checkbox"
                      checked={task.status === 'DONE'}
                      disabled={statusChange.isPending}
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
        <form className="group zreatomclean-task-form" onSubmit={handleAdd}>
          <div className="field zreatomclean-task-field">
            <label htmlFor={inputId}>New task</label>
            <input
              id={inputId}
              value={title}
              maxLength={100}
              onChange={(event) => {
                setTitle(event.currentTarget.value);
              }}
              placeholder="Take photos"
            />
          </div>
          <button
            type="submit"
            className="btn"
            disabled={addition.isPending || !title.trim()}
          >
            {addition.isPending ? 'Adding…' : 'Add task'}
          </button>
        </form>
      </div>
    </div>
  );
}
