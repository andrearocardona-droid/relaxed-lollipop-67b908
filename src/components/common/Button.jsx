import './Button.css';

/**
 * Botón reutilizable con variantes visuales acordes al tema oscuro y verde eléctrico.
 */
function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  onClick,
  className = '',
  ...rest
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`km-btn km-btn--${variant} km-btn--${size} ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  );
}

export default Button;
