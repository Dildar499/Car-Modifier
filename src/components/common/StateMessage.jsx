export function LoadingState({ title = 'Loading...', message = 'Please wait while we fetch the latest data.' }) {
  return (
    <div className="empty-state">
      <h3>{title}</h3>
      <p>{message}</p>
    </div>
  );
}

export function ErrorState({ title = 'Unable to load data', message, onRetry }) {
  return (
    <div className="empty-state">
      <h3>{title}</h3>
      <p>{message || 'Something went wrong. Please try again.'}</p>
      {onRetry && (
        <button type="button" className="btn-brand btn-brand-outline-dark btn-sm-brand" onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  );
}

export function EmptyState({ title = 'Nothing found', message, action }) {
  return (
    <div className="empty-state">
      <h3>{title}</h3>
      {message && <p>{message}</p>}
      {action}
    </div>
  );
}
