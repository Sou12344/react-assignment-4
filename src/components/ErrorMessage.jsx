function ErrorMessage({ message }) {
  if (!message) return null;

  return (
    <div className="status-box error-box" role="alert">
      <p className="error-title">Unable to load weather</p>
      <p className="error-detail">{message}</p>
    </div>
  );
}

export default ErrorMessage;