import type { ReactNode } from 'react';

interface FieldProps {
  label: string;
  htmlFor?: string;
  children: ReactNode;
  error?: string;
  className?: string;
}

export function Field({
  label,
  htmlFor,
  children,
  error,
  className = '',
}: FieldProps) {
  return (
    <label htmlFor={htmlFor} className={`field ${className}`.trim()}>
      <span>{label}</span>
      {children}
      {error && <span className="error">{error}</span>}
    </label>
  );
}
