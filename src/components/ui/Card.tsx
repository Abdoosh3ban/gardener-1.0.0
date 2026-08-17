import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../utils/helpers';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function Card({ children, className, ...props }: CardProps) {
  return (
    <div className={cn('rounded-lg border border-border bg-white shadow-soft', className)} {...props}>
      {children}
    </div>
  );
}
