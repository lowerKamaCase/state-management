import { useId, type ReactNode } from 'react';
import { Button } from '../atoms/Button';

interface DialogFrameProps {
  title: string;
  titleId?: string;
  children: ReactNode;
  onClose: () => void;
  busy?: boolean;
  closeLabel?: string;
}

export function DialogFrame({
  title,
  titleId,
  children,
  onClose,
  busy = false,
  closeLabel = 'Close',
}: DialogFrameProps) {
  const generatedTitleId = useId();
  const headingId = titleId ?? generatedTitleId;

  return (
    <div
      className="modal-overlay"
      onClick={(event) => {
        if (event.target === event.currentTarget && !busy) {
          onClose();
        }
      }}
    >
      <div
        className="modal ad-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={headingId}
        onKeyDown={(event) => {
          if (event.key === 'Escape' && !busy) {
            onClose();
          }
        }}
      >
        <div className="group-between">
          <h4 className="modal-title ad-dialog-title" id={headingId}>
            {title}
          </h4>
          <Button
            type="button"
            variant="icon"
            onClick={onClose}
            disabled={busy}
            aria-label={closeLabel}
          >
            Г—
          </Button>
        </div>
        <div className="ad-dialog-content">{children}</div>
      </div>
    </div>
  );
}
