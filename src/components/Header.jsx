import { Link, NavLink } from 'react-router'
import './Header.css'

const categories = [
  { label: 'HOME', path: '/' },
  { label: 'NEW IN', path: '/catalogo' },
  { label: 'BAGS', path: '/catalogo?categoria=bags' },
  { label: 'BEAUTY', path: '/catalogo?categoria=beauty' },
  { label: 'ACCESSORIES', path: '/catalogo?categoria=accessories' },
  { label: 'FRAGRANCES', path: '/catalogo?categoria=fragrances' },
  { label: 'SLEEPWEAR', path: '/catalogo?categoria=sleepwear' },
  { label: 'BRANDS', path: '/catalogo?categoria=brands' },
]

function Header() {
  return (
    <header className="header">
      <div className="announcement-bar">
        PINK LUXURY · FASHION & LIFESTYLE
      </div>

      <div className="header-main">
        <Link to="/" className="header-logo">
          <span className="logo-the">THE</span>
          <span className="logo-name">Pink</span>
          <span className="logo-collection">COLLECTION</span>
        </Link>

        <div className="header-actions">
          <Link to="/carrito" className="header-cart">
            <span className="cart-icon">♡</span>
            <span>MY BAG</span>
          </Link>
        </div>
      </div>

      <nav className="header-navigation">
        {categories.map((category) => (
          <NavLink
            key={category.label}
            to={category.path}
            end={category.path === '/'}
            className={({ isActive }) =>
              isActive && category.path === '/'
                ? 'nav-link active'
                : 'nav-link'
            }
          >
            {category.label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}

export default Header
