import { Link, NavLink } from 'react-router-dom';
import { NAV_ITEMS } from '../../data/navigation';
import { MUSIC_CATEGORIES } from '../../data/categories';
import './Sidebar.css';

/**
 * Barra lateral de navegación principal para escritorio.
 */
function Sidebar({ totalSongs, playableCount }) {
  return (
    <aside className="sidebar" aria-label="Navegación principal">
      <div className="sidebar__top">
        <div className="sidebar__brand">
          <span className="sidebar__logo" aria-hidden="true">
            K
          </span>
          <div>
            <p className="sidebar__name">Kodigo Music</p>
            <span className="sidebar__tagline">Streaming SPA</span>
          </div>
        </div>

        <nav className="sidebar__nav">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`.trim()
              }
            >
              <span className="sidebar__icon" aria-hidden="true">
                {item.icon}
              </span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar__collections">
          <p className="sidebar__section-title">Colecciones</p>
          <ul className="sidebar__collection-list">
            {MUSIC_CATEGORIES.map((category) => (
              <li key={category.id}>
                <Link
                  to={`/biblioteca?categoria=${category.id}`}
                  className="sidebar__collection-link"
                >
                  <span className="sidebar__dot" aria-hidden="true" />
                  <span>{category.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="sidebar__footer">
        <span className="sidebar__badge">Catálogo activo</span>
        <p className="sidebar__stats">{totalSongs} canciones registradas</p>
        <p className="sidebar__substats">{playableCount} listas para reproducir</p>
      </div>
    </aside>
  );
}

export default Sidebar;
