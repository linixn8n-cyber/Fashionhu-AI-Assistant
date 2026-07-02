export default function Card({ children, className = "", ...props }) {
  return (
    <div
      className={`bg-white rounded-xl2 shadow-card border border-blush/60 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
