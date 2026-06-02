type LoadingIndicatorProps = {
  label?: string;
};

export function LoadingIndicator({ label = 'Ładowanie...' }: LoadingIndicatorProps) {
  return (
    <div className="loading" role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true" />
      {label}
    </div>
  );
}
