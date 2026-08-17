import type { SelectHTMLAttributes } from 'react';
import { cn } from '../../utils/helpers';

interface DropdownProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: string[];
}

export function Dropdown({ label, options, className, ...props }: DropdownProps) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-text">{label}</span>
      <select
        className={cn(
          'h-11 w-full rounded-md border border-border bg-white px-3 text-sm text-text outline-none focus:border-primary focus:ring-4 focus:ring-primary/10',
          className,
        )}
        {...props}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
