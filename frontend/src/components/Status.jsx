export const Loader = ({ label = "Loading" }) => (
  <div className="status" role="status"><span className="spinner" aria-hidden="true" />{label}…</div>
);
export const ErrorBox = ({ message, onRetry }) => (
  <div className="alert err" role="alert">
    {message}
    {onRetry && <button className="link" onClick={onRetry}>Try again</button>}
  </div>
);
