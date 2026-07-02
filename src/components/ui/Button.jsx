const VARIANTS = {
  primary: "bg-berry text-cream hover:bg-berry-dark",
  gold: "bg-gold text-ink hover:bg-gold-light",
  ghost: "bg-transparent text-ink hover:bg-blush",
  outline: "bg-transparent text-berry border border-berry hover:bg-blush",
  danger: "bg-error text-cream hover:opacity-90",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  icon: Icon,
  className = "",
  ...props
}) {
  const sizeClasses = size === "sm" ? "text-sm px-3 py-1.5" : "text-sm px-4 py-2.5";
  return (
    <button
      className={`inline-flex items-center gap-2 rounded-full font-body font-medium transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed ${VARIANTS[variant]} ${sizeClasses} ${className}`}
      {...props}
    >
      {Icon && <Icon size={16} strokeWidth={2} />}
      {children}
    </button>
  );
}
