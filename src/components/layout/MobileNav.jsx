import { NavLink } from 'react-router-dom';
import { NAV_ITEMS } from '../../data/navigation';
import './MobileNav.css';

/**
 * Barra inferior fija para navegación en dispositivos móviles.
 */
function MobileNav() {
  return (
    <nav className="mobile-nav" aria-label="Navegación móvil">
      {NAV_ITEMS.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          className={({ isActive }) =>
            `mobile-nav__link ${isActive ? 'mobile-nav__link--active' : ''}`.trim()
          }
        >
          <span className="mobile-nav__icon" aria-hidden="true">
            {item.icon}
          </span>
          <span className="mobile-nav__label">{item.shortLabel}</span>
        </NavLink>
      ))}
    </nav>
  );
}

export default MobileNav;
