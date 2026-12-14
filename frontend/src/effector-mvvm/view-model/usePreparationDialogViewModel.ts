import { useEffectorState } from '../../shared/lib/effector/useEffectorState';
import {
  MAX_PREPARATION_TASK_TITLE_LENGTH,
  parsePreparationTaskTitle,
  type PreparationTask,
} from '../common/preparation-task';
import type { MvvmDataSource } from '../data-source';
import { useAddPreparationTask } from '../slices/add-preparation-task';
import { usePreparationTasks } from '../slices/list-preparation-tasks/usePreparationTasks';
import { useSetPreparationTaskStatus } from '../slices/set-preparation-task-status';

export function usePreparationDialogViewModel(
  source: Pick<
    MvvmDataSource,
    'listTasks' | 'mode' | 'addTask' | 'setTaskStatus'
  >,
  carId: string,
  onChanged: () => void,
) {
  const list = usePreparationTasks({
    carId: carId,
    listTasks: source.listTasks,
    mode: source.mode,
  });
  const [title, setTitle] = useEffectorState('');
  const [validationError, setValidationError] = useEffectorState<string | null>(
    null,
  );

  const refresh = () => {
    void list.refetch();
    onChanged();
  };
  const add = useAddPreparationTask({
    onSuccess: () => {
      setTitle('');
      refresh();
    },
    addTask: source.addTask,
  });
  const status = useSetPreparationTaskStatus({
    onSuccess: refresh,
    setTaskStatus: source.setTaskStatus,
  });

  const addTask = () => {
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

  return {
    tasks: list.tasks,
    isLoading: list.isLoading,
    listError: list.error,
    title,
    setTitle,
    validationError,
    addError: add.error,
    statusError: status.error,
    isAdding: add.isPending,
    isChangingStatus: status.isPending,
    isMutating: add.isPending || status.isPending,
    maxTitleLength: MAX_PREPARATION_TASK_TITLE_LENGTH,
    addTask,
    toggleStatus,
  };
}
