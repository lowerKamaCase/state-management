import type { FormEventHandler, ReactNode } from 'react';
import { Button } from '../atoms/Button';
import { Input } from '../atoms/Input';
import { Select } from '../atoms/Select';
import { BODY_TYPES } from '../model/car/constants/body-types';
import type { CarFormErrors } from '../model/car/types/car-form-errors';
import type { CreateCarInput } from '../model/car/types/create-car-input';
import { DialogFrame } from '../molecules/DialogFrame';
import { Field } from '../molecules/Field';

interface CarFormProps {
  title: string;
  submitLabel: string;
  initialValues?: CreateCarInput;
  children?: ReactNode;
  errors: CarFormErrors;
  submitError: string | null;
  busy: boolean;
  onClose: () => void;
  onSubmit: FormEventHandler<HTMLFormElement>;
}

export function CarForm({
  title,
  submitLabel,
  initialValues,
  children,
  errors,
  submitError,
  busy,
  onClose,
  onSubmit,
}: CarFormProps) {
  return (
    <DialogFrame title={title} onClose={onClose} busy={busy}>
      <form className="stack" onSubmit={onSubmit}>
        {submitError && (
          <div className="alert" role="alert">
            {submitError}
          </div>
        )}
        {children}
        <Field label="Brand *" error={errors.brand}>
          <Input
            name="brand"
            defaultValue={initialValues?.brand ?? ''}
            maxLength={50}
          />
        </Field>
        <Field label="Model *" error={errors.model}>
          <Input
            name="model"
            defaultValue={initialValues?.model ?? ''}
            maxLength={50}
          />
        </Field>
        <Field label="Year *" error={errors.year}>
          <Input
            name="year"
            type="number"
            defaultValue={initialValues?.year ?? new Date().getFullYear()}
          />
        </Field>
        <Field label="Price *" error={errors.price}>
          <Input
            name="price"
            type="number"
            min={0}
            step="any"
            defaultValue={initialValues?.price ?? 0}
          />
        </Field>
        <Field label="Mileage" error={errors.mileage}>
          <Input
            name="mileage"
            type="number"
            min={0}
            defaultValue={initialValues?.mileage ?? 0}
          />
        </Field>
        <Field label="Color *" error={errors.color}>
          <Input
            name="color"
            defaultValue={initialValues?.color ?? ''}
            maxLength={30}
          />
        </Field>
        <Field label="Body type *" error={errors.bodyType}>
          <Select name="bodyType" defaultValue={initialValues?.bodyType ?? ''}>
            <option value="">Select...</option>
            {BODY_TYPES.map((type) => {
              return (
                <option key={type} value={type}>
                  {type}
                </option>
              );
            })}
          </Select>
        </Field>
        <Button type="submit" disabled={busy}>
          {busy ? 'Saving...' : submitLabel}
        </Button>
      </form>
    </DialogFrame>
  );
}
