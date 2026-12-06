import { useId, type ReactNode } from 'react';
import { BODY_TYPES } from '../common/car-domain';
import type { FormErrors, FormValues } from '../view-model/useCarFormViewModel';

interface CarFormModalProps {
  title: string;
  submitLabel: string;
  picker?: ReactNode;
  onClose: () => void;
  onSubmit: () => Promise<void>;
  isSubmitting: boolean;
  values: FormValues;
  errors: FormErrors;
  submitError: string | null;
  onFieldChange: <K extends keyof FormValues>(
    key: K,
    value: FormValues[K],
  ) => void;
}

export function CarFormModal({
  title,
  submitLabel,
  picker,
  onClose,
  onSubmit,
  isSubmitting,
  values,
  errors,
  submitError,
  onFieldChange,
}: CarFormModalProps) {
  const uid = useId();
  const fieldId = (name: string) => {
    return `${uid}-${name}`;
  };
  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    void onSubmit();
  };

  return (
    <div
      className="modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={fieldId('title')}
      >
        <h4 className="modal-title" id={fieldId('title')}>
          {title}
        </h4>
        <form onSubmit={handleSubmit}>
          <div className="stack">
            {submitError && (
              <div className="alert">
                <div className="alert-title">Error</div>
                {submitError}
              </div>
            )}
            {picker}
            <div className="field">
              <label htmlFor={fieldId('brand')}>Brand *</label>
              <input
                id={fieldId('brand')}
                value={values.brand}
                onChange={(e) => {
                  onFieldChange('brand', e.currentTarget.value);
                }}
              />
              {errors.brand && <span className="error">{errors.brand}</span>}
            </div>
            <div className="field">
              <label htmlFor={fieldId('model')}>Model *</label>
              <input
                id={fieldId('model')}
                value={values.model}
                onChange={(e) => {
                  onFieldChange('model', e.currentTarget.value);
                }}
              />
              {errors.model && <span className="error">{errors.model}</span>}
            </div>
            <div className="field">
              <label htmlFor={fieldId('year')}>Year *</label>
              <input
                id={fieldId('year')}
                type="number"
                value={values.year}
                onChange={(e) => {
                  onFieldChange('year', Number(e.currentTarget.value));
                }}
              />
              {errors.year && <span className="error">{errors.year}</span>}
            </div>
            <div className="field">
              <label htmlFor={fieldId('price')}>Price *</label>
              <input
                id={fieldId('price')}
                type="number"
                min={0}
                step="any"
                value={values.price}
                onChange={(e) => {
                  onFieldChange('price', Number(e.currentTarget.value));
                }}
              />
              {errors.price && <span className="error">{errors.price}</span>}
            </div>
            <div className="field">
              <label htmlFor={fieldId('mileage')}>Mileage</label>
              <input
                id={fieldId('mileage')}
                type="number"
                min={0}
                value={values.mileage}
                onChange={(e) => {
                  onFieldChange('mileage', Number(e.currentTarget.value));
                }}
              />
              {errors.mileage && (
                <span className="error">{errors.mileage}</span>
              )}
            </div>
            <div className="field">
              <label htmlFor={fieldId('color')}>Color *</label>
              <input
                id={fieldId('color')}
                value={values.color}
                onChange={(e) => {
                  onFieldChange('color', e.currentTarget.value);
                }}
              />
              {errors.color && <span className="error">{errors.color}</span>}
            </div>
            <div className="field">
              <label htmlFor={fieldId('bodyType')}>Body type *</label>
              <select
                id={fieldId('bodyType')}
                value={values.bodyType}
                onChange={(e) => {
                  onFieldChange(
                    'bodyType',
                    BODY_TYPES.find((type) => {
                      return type === e.currentTarget.value;
                    }) ?? '',
                  );
                }}
              >
                <option value="">SelectвЂ¦</option>
                {BODY_TYPES.map((t) => {
                  return (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  );
                })}
              </select>
              {errors.bodyType && (
                <span className="error">{errors.bodyType}</span>
              )}
            </div>
            <button
              type="submit"
              className="btn"
              disabled={isSubmitting}
              style={{ marginTop: 8 }}
            >
              {isSubmitting ? 'SavingвЂ¦' : submitLabel}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
