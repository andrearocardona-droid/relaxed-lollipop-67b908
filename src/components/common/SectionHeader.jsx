import './SectionHeader.css';

/**
 * Encabezado reutilizable para vistas o bloques de categoría.
 */
function SectionHeader({ eyebrow, title, subtitle, action }) {
  return (
    <header className="section-header">
      <div className="section-header__copy">
        {eyebrow && <span className="section-header__eyebrow">{eyebrow}</span>}
        <h2 className="section-header__title">{title}</h2>
        {subtitle && <p className="section-header__subtitle">{subtitle}</p>}
      </div>
      {action && <div className="section-header__action">{action}</div>}
    </header>
  );
}

export default SectionHeader;
