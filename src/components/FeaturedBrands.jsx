import { Link } from 'react-router'
import './FeaturedBrands.css'

const brands = [
  {
    id: 'victorias-secret',
    name: "Victoria's Secret",
    description: 'Belleza, fragancias y mucho más',
    category: 'brands',
    image: '/images/victorias-secret.jpg',
  },
  {
    id: 'beauty',
    name: 'Beauty Collection',
    description: 'Tus favoritos de belleza',
    category: 'beauty',
    image: '/images/beauty-collection.jpg',
  },
]

function FeaturedBrands() {
  return (
    <section className="brands-section">
      <div className="brands-heading">
        <span className="brands-eyebrow">
          NUESTRAS MARCAS
        </span>

        <h2>
          Descubrí tus <span>favoritas</span>
        </h2>

        <p>
          Marcas y productos seleccionados para vos.
        </p>
      </div>

      <div className="brands-grid">
        {brands.map((brand) => (
          <Link
            key={brand.id}
            to={`/catalogo?categoria=${brand.category}`}
            className="brand-card"
          >
            <img
              src={brand.image}
              alt={brand.name}
              className="brand-image"
            />

            <div className="brand-overlay">
              <span className="brand-description">
                {brand.description}
              </span>

              <h3>{brand.name}</h3>

              <span className="brand-link">
                DESCUBRIR MÁS →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default FeaturedBrands
