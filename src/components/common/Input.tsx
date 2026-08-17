import type { InputHTMLAttributes } from 'react';
import { cn } from '../../utils/helpers';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  helperText?: string;
}

export function Input({ id, label, helperText, className, ...props }: InputProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, '-');

  return (
    <label htmlFor={inputId} className="block">
      <span className="mb-2 block text-sm font-semibold text-text">{label}</span>
      <input
        id={inputId}
        className={cn(
          'h-11 w-full rounded-md border border-border bg-white px-3 text-sm text-text outline-none transition placeholder:text-muted/70 focus:border-primary focus:ring-4 focus:ring-primary/10',
          className,
        )}
        {...props}
      />
      {helperText ? <span className="mt-1 block text-xs text-muted">{helperText}</span> : null}
    </label>
  );
}
