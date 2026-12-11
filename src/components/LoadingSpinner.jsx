function LoadingSpinner() {
  return (
    <div className="status-box loading-box" role="status" aria-live="polite">
      <div className="spinner" />
      <p>Fetching latest weather data...</p>
    </div>
  );
}

export default LoadingSpinner;