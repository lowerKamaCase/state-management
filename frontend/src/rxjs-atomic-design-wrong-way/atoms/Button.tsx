import type { ButtonHTMLAttributes } from 'react';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'default' | 'icon' | 'danger';
};

export function Button({
  variant = 'primary',
  className = '',
  ...props
}: ButtonProps) {
  const base = variant === 'icon' ? 'btn-icon' : 'btn';
  const appearance =
    variant === 'default'
      ? 'btn-default'
      : variant === 'danger'
        ? 'ad-danger'
        : '';
  return (
    <button
      {...props}
      className={`${base} ${appearance} ${className}`.trim()}
    />
  );
}
