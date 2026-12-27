import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import navigation from '../data/navigation'
import brands from '../data/brands'
import './Header.css'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [brandsOpen, setBrandsOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
    setBrandsOpen(false)
  }

  return (
    <header className="header">
      <div className="announcement-bar">
        LUJO ROSA · MODA Y ESTILO DE VIDA
      </div>

      <div className="header-main">
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <Link to="/" className="header-logo">
          <span className="logo-the">THE</span>
          <span className="logo-name">Pink</span>
          <span className="logo-collection">COLLECTION</span>
        </Link>

        <div className="header-actions">
          <Link to="/carrito" className="header-cart">
            <svg
              className="cart-icon"
              xmlns="http://www.w3.org/2000/svg"
              width="23"
              height="23"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>

            <span>MI CARRITO</span>
          </Link>
        </div>
      </div>

      {menuOpen && (
        <div
          className="menu-overlay"
          onClick={closeMenu}
        ></div>
      )}

      <nav className={`side-menu ${menuOpen ? 'open' : ''}`}>
        <div className="side-menu-header">
          <span>THE PINK COLLECTION</span>

          <button
            onClick={closeMenu}
            aria-label="Cerrar menú"
          >
            ×
          </button>
        </div>

        <div className="side-menu-links">
          {navigation.map((item) => (
            <div key={item.path}>
              {item.path === '/all-the-brands' ? (
                <>
                  <button
                    type="button"
                    className="side-menu-link brands-menu-toggle"
                    onClick={() => setBrandsOpen(!brandsOpen)}
                    aria-expanded={brandsOpen}
                    aria-controls="brands-submenu"
                  >
                    {item.label}

                    <span className={`menu-arrow ${brandsOpen ? 'expanded' : ''}`}>
                      ⌄
                    </span>
                  </button>

                  {brandsOpen && (
                    <div
                      className="brands-submenu"
                      id="brands-submenu"
                    >
                      <Link
                        to="/all-the-brands"
                        className="brands-submenu-link all-brands-link"
                        onClick={closeMenu}
                      >
                        All brands
                      </Link>

                      {brands.map((brand) => (
                        <Link
                          key={brand.id}
                          to={`/catalogo?marca=${brand.id}`}
                          className="brands-submenu-link"
                          onClick={closeMenu}
                        >
                          {brand.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <NavLink
                  to={item.path}
                  end
                  onClick={closeMenu}
                  className="side-menu-link"
                >
                  {item.label}
                </NavLink>
              )}
            </div>
          ))}
        </div>

        <span className="side-menu-caption">
          UN TOQUE DE LUJO
        </span>
      </nav>
    </header>
  )
}

export default Header