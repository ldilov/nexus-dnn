/* NexuDNN Button — all intents flow through tokenized classes.
   variant: primary | secondary | ghost | write | danger
   size: sm | md | lg (default lg = 40px)                       */
export function Button({
  variant = "secondary",
  size = "lg",
  icon,
  trailingIcon,
  loading = false,
  disabled = false,
  children,
  onClick,
  title,
}) {
  const variantClass = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    ghost: "btn-ghost",
    write: "btn-tertiary",
    danger: "btn-danger",
  }[variant] || "btn-secondary";
  const sizeClass = size === "sm" ? " btn--sm" : size === "md" ? " btn--md" : "";
  return (
    <button
      type="button"
      className={`btn ${variantClass}${sizeClass}${loading ? " is-loading" : ""}`}
      disabled={disabled}
      onClick={onClick}
      title={title}
    >
      {loading ? (
        <span className="material-symbols-outlined">progress_activity</span>
      ) : (
        icon && <span className="material-symbols-outlined">{icon}</span>
      )}
      {children}
      {trailingIcon && <span className="material-symbols-outlined">{trailingIcon}</span>}
    </button>
  );
}
