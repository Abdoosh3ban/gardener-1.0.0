import { cn } from '../../utils/helpers';

interface BadgeProps {
  children: string;
  tone?: 'success' | 'warning' | 'neutral' | 'primary';
}

const tones = {
  success: 'bg-success/10 text-success',
  warning: 'bg-warning/10 text-warning',
  neutral: 'bg-muted/10 text-muted',
  primary: 'bg-primary/10 text-primary',
};

export function Badge({ children, tone = 'neutral' }: BadgeProps) {
  return <span className={cn('inline-flex rounded-full px-2.5 py-1 text-xs font-semibold', tones[tone])}>{children}</span>;
}
