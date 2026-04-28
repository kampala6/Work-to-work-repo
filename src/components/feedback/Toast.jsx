export function Toast({ message }) {
  if (!message) return null;

  return (
    <div className="toast" style={{ display: 'block' }} role="status" aria-live="polite">
      {message}
    </div>
  );
}


