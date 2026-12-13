import { useId } from 'react';
import type { CarRepository } from '../../application/ports/CarRepository';
import { useDeleteCar } from '../model/useDeleteCar';
import './delete-car-dialog.css';

interface DeleteCarDialogProps {
  carId: string;
  carName: string;
  onClose: () => void;
  onDeleted: () => void;
  removeCar: CarRepository['remove'];
}

export function DeleteCarDialog({
  carId,
  carName,
  onClose,
  onDeleted,
  removeCar,
}: DeleteCarDialogProps) {
  const titleId = useId();
  const deletion = useDeleteCar({ removeCar, onSuccess: onDeleted });

  return (
    <div
      className="modal-overlay"
      onClick={(event) => {
        if (event.target === event.currentTarget && !deletion.isPending) {
          onClose();
        }
      }}
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onKeyDown={(event) => {
          if (event.key === 'Escape' && !deletion.isPending) {
            onClose();
          }
        }}
      >
        <h4 className="modal-title" id={titleId}>
          Delete car?
        </h4>
        <p>Delete {carName}? This action cannot be undone.</p>
        {deletion.error && (
          <div className="alert alert-mb" role="alert">
            {deletion.error}
          </div>
        )}
        <div className="group zreatomclean-delete-actions">
          <button
            type="button"
            className="btn btn-default"
            onClick={onClose}
            disabled={deletion.isPending}
            autoFocus
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn zreatomclean-delete-button"
            onClick={() => {
              deletion.deleteCar(carId);
            }}
            disabled={deletion.isPending}
          >
            {deletion.isPending ? 'Deleting…' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
}
