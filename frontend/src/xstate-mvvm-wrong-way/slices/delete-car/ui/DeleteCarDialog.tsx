import { useId } from 'react';
import type { MvvmDataSource } from '../../../data-source';
import { useDeleteCarDialogViewModel } from '../view-model/useDeleteCarDialogViewModel';
import './delete-car-dialog.css';

interface DeleteCarDialogProps {
  carId: string;
  carName: string;
  onClose: () => void;
  onDeleted: () => void;
  deleteCar: MvvmDataSource['deleteCar'];
}

export function DeleteCarDialog({
  carId,
  carName,
  onClose,
  onDeleted,
  deleteCar,
}: DeleteCarDialogProps) {
  const viewModel = useDeleteCarDialogViewModel(deleteCar, carId, onDeleted);
  return (
    <DeleteCarDialogView
      carName={carName}
      onClose={onClose}
      viewModel={viewModel}
    />
  );
}

interface DeleteCarDialogViewProps {
  carName: string;
  onClose: () => void;
  viewModel: {
    isPending: boolean;
    error: string | null;
    confirmDelete: () => void;
  };
}

function DeleteCarDialogView({
  carName,
  onClose,
  viewModel,
}: DeleteCarDialogViewProps) {
  const titleId = useId();

  return (
    <div
      className="modal-overlay"
      onClick={(event) => {
        if (event.target === event.currentTarget && !viewModel.isPending) {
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
          if (event.key === 'Escape' && !viewModel.isPending) {
            onClose();
          }
        }}
      >
        <h4 className="modal-title" id={titleId}>
          Delete car?
        </h4>
        <p>Delete {carName}? This action cannot be undone.</p>
        {viewModel.error && (
          <div className="alert alert-mb" role="alert">
            {viewModel.error}
          </div>
        )}
        <div className="group xstate-mvvm-delete-actions">
          <button
            type="button"
            className="btn btn-default"
            onClick={onClose}
            disabled={viewModel.isPending}
            autoFocus
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn xstate-mvvm-delete-button"
            onClick={viewModel.confirmDelete}
            disabled={viewModel.isPending}
          >
            {viewModel.isPending ? 'Deleting…' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
}
