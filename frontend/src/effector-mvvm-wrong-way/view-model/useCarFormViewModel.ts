import { useEffectorState } from '../../shared/lib/effector/useEffectorState';
import type { BodyType, CreateCarInput } from '../common/car-domain';

export interface FormValues {
  brand: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  color: string;
  bodyType: BodyType | '';
}

export type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMPTY_VALUES: FormValues = {
  brand: '',
  model: '',
  year: new Date().getFullYear(),
  price: 0,
  mileage: 0,
  color: '',
  bodyType: '',
};

function fromInput(input?: CreateCarInput): FormValues {
  if (!input) {
    return EMPTY_VALUES;
  }
  return {
    brand: input.brand,
    model: input.model,
    year: input.year,
    price: input.price,
    mileage: input.mileage,
    color: input.color,
    bodyType: input.bodyType,
  };
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.brand.trim()) {
    errors.brand = 'Required';
  } else if (values.brand.length > 50) {
    errors.brand = 'Max 50 characters';
  }
  if (!values.model.trim()) {
    errors.model = 'Required';
  } else if (values.model.length > 50) {
    errors.model = 'Max 50 characters';
  }
  if (!values.color.trim()) {
    errors.color = 'Required';
  } else if (values.color.length > 30) {
    errors.color = 'Max 30 characters';
  }
  const maxYear = new Date().getFullYear() + 1;
  if (
    !Number.isInteger(values.year) ||
    values.year < 1900 ||
    values.year > maxYear
  ) {
    errors.year = `Must be between 1900 and ${maxYear}`;
  }
  if (!Number.isFinite(values.price) || values.price < 0) {
    errors.price = 'Must be non-negative';
  }
  if (!Number.isInteger(values.mileage) || values.mileage < 0) {
    errors.mileage = 'Must be non-negative';
  }
  if (!values.bodyType) {
    errors.bodyType = 'Required';
  }
  return errors;
}

interface FormOptions {
  initialValues?: CreateCarInput;
  onSubmit: (values: CreateCarInput) => Promise<void>;
  onClose: () => void;
}

export function useCarFormViewModel({
  initialValues,
  onSubmit,
  onClose,
}: FormOptions) {
  const [values, setValues] = useEffectorState<FormValues>(() => {
    return fromInput(initialValues);
  });
  const [errors, setErrors] = useEffectorState<FormErrors>({});
  const [submitError, setSubmitError] = useEffectorState<string | null>(null);

  const setField = <K extends keyof FormValues>(
    key: K,
    value: FormValues[K],
  ) => {
    setValues((current) => {
      return { ...current, [key]: value };
    });
  };

  const submit = async () => {
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0 || !values.bodyType) {
      return;
    }
    setSubmitError(null);
    try {
      await onSubmit({ ...values, bodyType: values.bodyType });
      onClose();
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : 'Failed to save car',
      );
    }
  };

  return { values, errors, submitError, setField, submit };
}
