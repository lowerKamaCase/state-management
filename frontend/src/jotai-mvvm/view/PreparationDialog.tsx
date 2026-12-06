import { useId, type FormEvent } from 'react';
import type { PreparationTask } from '../common/preparation-task';
import { usePreparationDialogViewModel } from '../view-model/usePreparationDialogViewModel';
import './dialog.css';

interface PreparationDialogProps {
  carId: string;
  carName: string;
  onClose: () => void;
  onChanged: () => void;
}

export function PreparationDialog({
  carId,
  carName,
  onClose,
  onChanged,
}: PreparationDialogProps) {
  const viewModel = usePreparationDialogViewModel(carId, onChanged);
  return (
    <PreparationDialogView
      carName={carName}
      onClose={onClose}
      viewModel={viewModel}
    />
  );
}

interface PreparationDialogViewProps {
  carName: string;
  onClose: () => void;
  viewModel: {
    tasks: PreparationTask[];
    isLoading: boolean;
    listError: string | null;
    title: string;
    setTitle: (value: string) => void;
    validationError: string | null;
    addError: string | null;
    statusError: string | null;
    isAdding: boolean;
    isChangingStatus: boolean;
    isMutating: boolean;
    maxTitleLength: number;
    addTask: () => void;
    toggleStatus: (task: PreparationTask) => void;
  };
}

function PreparationDialogView({
  carName,
  onClose,
  viewModel,
}: PreparationDialogViewProps) {
  const titleId = useId();
  const inputId = useId();

  const handleAdd = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    viewModel.addTask();
  };

  return (
    <div
      className="modal-overlay"
      onClick={(event) => {
        if (event.target === event.currentTarget && !viewModel.isMutating) {
          onClose();
        }
      }}
    >
      <div
        className="modal jotai-mvvm-preparation-dialog"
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
            disabled={viewModel.isMutating}
            aria-label="Close preparation tasks"
          >
            вњ•
          </button>
        </div>
        {viewModel.listError && (
          <div className="alert alert-mb">{viewModel.listError}</div>
        )}
        {viewModel.validationError && (
          <div className="alert alert-mb" role="alert">
            {viewModel.validationError}
          </div>
        )}
        {viewModel.addError && (
          <div className="alert alert-mb" role="alert">
            {viewModel.addError}
          </div>
        )}
        {viewModel.statusError && (
          <div className="alert alert-mb" role="alert">
            {viewModel.statusError}
          </div>
        )}
        {viewModel.isLoading ? (
          <p>Loading tasksвЂ¦</p>
        ) : (
          <ul className="jotai-mvvm-task-list">
            {viewModel.tasks.map((task) => {
              return (
                <li key={task.id}>
                  <label
                    className={
                      task.status === 'DONE'
                        ? 'jotai-mvvm-task-done'
                        : undefined
                    }
                  >
                    <input
                      type="checkbox"
                      checked={task.status === 'DONE'}
                      disabled={viewModel.isChangingStatus}
                      onChange={() => {
                        viewModel.toggleStatus(task);
                      }}
                    />
                    <span>{task.title}</span>
                  </label>
                </li>
              );
            })}
            {viewModel.tasks.length === 0 && (
              <li className="text-dim">No preparation tasks yet.</li>
            )}
          </ul>
        )}
        <form className="group jotai-mvvm-task-form" onSubmit={handleAdd}>
          <div className="field jotai-mvvm-task-field">
            <label htmlFor={inputId}>New task</label>
            <input
              id={inputId}
              value={viewModel.title}
              maxLength={viewModel.maxTitleLength}
              onChange={(event) => {
                viewModel.setTitle(event.currentTarget.value);
              }}
              placeholder="Take photos"
            />
          </div>
          <button
            type="submit"
            className="btn"
            disabled={viewModel.isAdding || !viewModel.title.trim()}
          >
            {viewModel.isAdding ? 'AddingвЂ¦' : 'Add task'}
          </button>
        </form>
      </div>
    </div>
  );
}
