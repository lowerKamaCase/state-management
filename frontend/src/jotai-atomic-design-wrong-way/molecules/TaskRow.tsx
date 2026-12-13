import { Input } from '../atoms/Input';
import type { PreparationTask } from '../model/preparation-task/types/preparation-task';

interface TaskRowProps {
  task: PreparationTask;
  busy: boolean;
  onToggle: (task: PreparationTask) => void;
}

export function TaskRow({ task, busy, onToggle }: TaskRowProps) {
  return (
    <li>
      <label className="ad-task-item">
        <Input
          type="checkbox"
          checked={task.status === 'DONE'}
          disabled={busy}
          onChange={() => {
            onToggle(task);
          }}
        />
        <span className={task.status === 'DONE' ? 'ad-task-done' : undefined}>
          {task.title}
        </span>
      </label>
    </li>
  );
}
