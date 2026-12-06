import { Button } from '../atoms/Button';
import { DialogFrame } from '../molecules/DialogFrame';

interface DeleteConfirmationProps {
  carName: string;
  busy: boolean;
  error: string | null;
  onClose: () => void;
  onConfirm: () => void;
}

export function DeleteConfirmation({
  carName,
  busy,
  error,
  onClose,
  onConfirm,
}: DeleteConfirmationProps) {
  return (
    <DialogFrame title="Delete car?" onClose={onClose} busy={busy}>
      <p>Delete {carName}? This action cannot be undone.</p>
      {error && (
        <div className="alert" role="alert">
          {error}
        </div>
      )}
      <div className="group ad-dialog-actions">
        <Button
          type="button"
          variant="default"
          onClick={onClose}
          disabled={busy}
          autoFocus
        >
          Cancel
        </Button>
        <Button
          type="button"
          variant="danger"
          onClick={onConfirm}
          disabled={busy}
        >
          {busy ? 'DeletingвЂ¦' : 'Delete'}
        </Button>
      </div>
    </DialogFrame>
  );
}
