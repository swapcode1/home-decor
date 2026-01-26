export function Button({ children, className = "", ...props }) {
  return (
    <button
      className={`px-4 py-2 rounded-lg bg-black text-white ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
