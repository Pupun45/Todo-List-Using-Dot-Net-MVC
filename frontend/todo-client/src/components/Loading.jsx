/**
 * Loading spinner component.
 */
function Loading({ message = 'Loading...' }) {
  return (
    <div className="loading-container">
      <div className="spinner" aria-label="Loading" />
      <p className="loading-text">{message}</p>
    </div>
  );
}

export default Loading;
