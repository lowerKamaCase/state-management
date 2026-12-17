import type { FormEventHandler } from 'react';
import { Button } from '../atoms/Button';
import { Input } from '../atoms/Input';
import type { PreparationTask } from '../model/preparation-task/types/preparation-task';
import { DialogFrame } from '../molecules/DialogFrame';
import { Field } from '../molecules/Field';
import { TaskRow } from '../molecules/TaskRow';

interface PreparationTasksProps {
  titleId: string;
  inputId: string;
  carName: string;
  tasks: readonly PreparationTask[];
  isLoading: boolean;
  listError: string | null;
  validationError: string | null;
  addError: string | null;
  statusError: string | null;
  title: string;
  adding: boolean;
  changingStatus: boolean;
  isMutating: boolean;
  onTitleChange: (title: string) => void;
  onAdd: FormEventHandler<HTMLFormElement>;
  onToggle: (task: PreparationTask) => void;
  onClose: () => void;
}

export function PreparationTasks({
  titleId,
  inputId,
  carName,
  tasks,
  isLoading,
  listError,
  validationError,
  addError,
  statusError,
  title,
  adding,
  changingStatus,
  isMutating,
  onTitleChange,
  onAdd,
  onToggle,
  onClose,
}: PreparationTasksProps) {
  return (
    <DialogFrame
      title={`Preparation: ${carName}`}
      titleId={titleId}
      onClose={onClose}
      busy={isMutating}
      closeLabel="Close preparation tasks"
    >
      {listError && <div className="alert alert-mb">{listError}</div>}
      {validationError && (
        <div className="alert alert-mb" role="alert">
          {validationError}
        </div>
      )}
      {addError && (
        <div className="alert alert-mb" role="alert">
          {addError}
        </div>
      )}
      {statusError && (
        <div className="alert alert-mb" role="alert">
          {statusError}
        </div>
      )}
      {isLoading ? (
        <p>Loading tasks…</p>
      ) : (
        <ul className="ad-task-list">
          {tasks.map((task) => {
            return (
              <TaskRow
                key={task.id}
                task={task}
                busy={changingStatus}
                onToggle={onToggle}
              />
            );
          })}
          {tasks.length === 0 && (
            <li className="text-dim">No preparation tasks yet.</li>
          )}
        </ul>
      )}
      <form className="group ad-task-form" onSubmit={onAdd}>
        <Field label="New task" htmlFor={inputId} className="ad-field-grow">
          <Input
            id={inputId}
            value={title}
            maxLength={100}
            onChange={(event) => {
              onTitleChange(event.currentTarget.value);
            }}
            placeholder="Take photos"
          />
        </Field>
        <Button type="submit" disabled={adding || !title.trim()}>
          {adding ? 'Adding…' : 'Add task'}
        </Button>
      </form>
    </DialogFrame>
  );
}
