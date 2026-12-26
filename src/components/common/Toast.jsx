export default function Toast({ message }) {
  return (
    <div
      className={message ? "toast is-open" : "toast"}
      role="status"
      aria-live="polite"
    >
      {message}
    </div>
  );
}
