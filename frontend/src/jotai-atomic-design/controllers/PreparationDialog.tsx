import { useId, useState, type FormEvent } from 'react';
import type { CarsDataSourceSelection } from '../dataSource';
import type { PreparationTask } from '../model/preparation-task/types/preparation-task';
import { useAddPreparationTask } from '../model/preparation-task/useAddPreparationTask';
import { usePreparationTasks } from '../model/preparation-task/usePreparationTasks';
import { useSetPreparationTaskStatus } from '../model/preparation-task/useSetPreparationTaskStatus';
import { PreparationTasks } from '../organisms/PreparationTasks';

interface PreparationDialogProps {
  carId: string;
  carName: string;
  onClose: () => void;
  onChanged: () => void;
  listTasks: CarsDataSourceSelection['source']['listTasks'];
  addTask: CarsDataSourceSelection['source']['addTask'];
  setTaskStatus: CarsDataSourceSelection['source']['setTaskStatus'];
  mode: CarsDataSourceSelection['mode'];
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
    const trimmed = title.trim();
    if (!trimmed || trimmed.length > 100) {
      setValidationError('Task title must contain 1–100 characters.');
      return;
    }
    setValidationError(null);
    add.addTask({ carId, title: trimmed });
  };

  const toggleStatus = (task: PreparationTask) => {
    status.setStatus({
      carId,
      taskId: task.id,
      status: task.status === 'DONE' ? 'OPEN' : 'DONE',
    });
  };

  return (
    <PreparationTasks
      titleId={titleId}
      inputId={inputId}
      carName={carName}
      tasks={list.tasks}
      isLoading={list.isLoading}
      listError={list.error}
      validationError={validationError}
      addError={add.error}
      statusError={status.error}
      title={title}
      adding={add.isPending}
      changingStatus={status.isPending}
      isMutating={isMutating}
      onTitleChange={setTitle}
      onAdd={handleAdd}
      onToggle={toggleStatus}
      onClose={onClose}
    />
  );
}
