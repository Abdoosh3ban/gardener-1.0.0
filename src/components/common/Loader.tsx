export function Loader({ label = 'Loading' }: { label?: string }) {
  return (
    <div className="flex items-center gap-3 text-sm font-medium text-muted" role="status" aria-live="polite">
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-border border-t-primary" />
      <span>{label}</span>
    </div>
  );
}
