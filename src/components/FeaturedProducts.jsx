import { Link } from 'react-router'
import products from '../data/products'
import './FeaturedProducts.css'

function FeaturedProducts() {
  const featuredProducts = products.filter(
    (product) => product.featured
  )

  return (
    <section className="featured-section">
      <div className="featured-heading">
        <span className="featured-eyebrow">
          NUESTRA SELECCIÓN
        </span>

        <h2>
          Productos <span>destacados</span>
        </h2>

        <p>
          Descubrí nuestros favoritos y encontrá tu próximo imprescindible.
        </p>
      </div>

      <div className="featured-grid">
        {featuredProducts.map((product) => (
          <article className="product-card" key={product.id}>
            <div className="product-image-container">
              <img
                src={product.image}
                alt={product.name}
                className="product-image"
                loading="lazy"
              />

              <span className="product-badge">
                DESTACADO
              </span>
            </div>

            <div className="product-info">
              <span className="product-category">
                {product.category}
              </span>

              <h3>{product.name}</h3>

              <p className="product-price">
                {product.price.toLocaleString('es-AR', {
                  style: 'currency',
                  currency: 'ARS',
                  maximumFractionDigits: 0,
                })}
              </p>

              <button className="add-to-cart-button">
                AGREGAR AL CARRITO
              </button>
            </div>
          </article>
        ))}
      </div>

      <div className="featured-footer">
        <Link to="/catalogo" className="featured-link">
          VER TODOS LOS PRODUCTOS →
        </Link>
      </div>
    </section>
  )
}

export default FeaturedProducts
